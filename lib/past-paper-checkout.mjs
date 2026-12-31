import {createHash, createHmac, timingSafeEqual} from 'node:crypto';
import {PastPaperRequestError, readCheckoutJson} from './past-paper-request.mjs';

const stripeAccount = 'acct_1Ud3jy3kRyy5p3ml';
const apiPath = '/api/past-paper-checkout/';
const scope = 'otc_past_paper';
const pagePath = (slug) => '/past-papers/' + slug + '/';
const sessionPattern = /^cs_(test|live)_[A-Za-z0-9]{10,240}$/;
const slugPattern = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const checkoutClosed = '此資料暫未開放購買。';
const unavailable = '暫時無法處理付款或下載，請稍後重試。';

class CheckoutError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function error(status, message) {
  return new CheckoutError(status, message);
}

function validSlug(slug) {
  return typeof slug === 'string' && slug.length <= 80 && slugPattern.test(slug);
}

export function checkoutConfig(env) {
  const mode = env.OTC_PAST_PAPERS_CHECKOUT;
  const stripeKey = env.OTC_PAST_PAPERS_STRIPE_KEY || '';
  const validKey = new RegExp('^(sk|rk)_' + mode + '_[A-Za-z0-9]+$').test(stripeKey) ||
    (mode === 'test' && /^rkcs_test_[A-Za-z0-9]+$/.test(stripeKey));
  const webhookSecret = env.OTC_PAST_PAPERS_WEBHOOK_SECRET || '';
  const hasWebhook = /^whsec_[A-Za-z0-9]+$/.test(webhookSecret);
  const hasEmail = Boolean(env.RESEND_API_KEY);
  const secret = env.OTC_PAST_PAPERS_DOWNLOAD_SECRET || '';
  let site;
  try {
    site = new URL(env.OTC_PAST_PAPERS_ORIGIN || 'https://overseasuk.com');
  } catch {
    return null;
  }
  if (!['test', 'live'].includes(mode) ||
      !validKey ||
      Buffer.byteLength(secret) < 32 || !env.OTC_PAST_PAPERS_DATABASE_URL ||
      site.protocol !== 'https:' || site.username || site.password ||
      site.pathname !== '/' || site.search || site.hash ||
      (mode === 'live' && (
        env.VERCEL_ENV !== 'production' || site.origin !== 'https://overseasuk.com' || !hasWebhook || !hasEmail
      ))) {
    return null;
  }
  return {
    mode, stripeKey, secret, origin: site.origin, databaseUrl: env.OTC_PAST_PAPERS_DATABASE_URL,
    webhookSecret: hasWebhook ? webhookSecret : null
  };
}

function proofCookieName(id) {
  return 'otc_pp_' + createHash('sha256').update(id).digest('hex').slice(0, 24);
}

function sign(value, config) {
  return createHmac('sha256', config.secret).update('otc-past-papers:' + config.mode + ':' + value).digest('base64url');
}

export function matchesSignature(value, expected) {
  if (typeof value !== 'string' || value.length !== expected.length) return false;
  const actual = Buffer.from(value);
  const target = Buffer.from(expected);
  return actual.length === target.length && timingSafeEqual(actual, target);
}

function hasCheckoutProof(req, id, config) {
  const cookie = req.headers.cookie?.split(';').map((value) => value.trim()).find((value) => value.startsWith(proofCookieName(id) + '='));
  return matchesSignature(cookie?.split('=')[1], sign('checkout:' + id, config));
}

export function downloadToken(slug, edition, sessionId, config, now, lifetimeSeconds = 900) {
  const payload = Buffer.from(JSON.stringify({
    slug, edition, sessionId, exp: Math.floor(now / 1000) + lifetimeSeconds
  })).toString('base64url');
  return payload + '.' + sign('download:' + payload, config);
}

function parseDownloadToken(token, config, now) {
  if (typeof token !== 'string' || token.length > 1200 || !/^[\w-]+\.[\w-]+$/.test(token)) return null;
  const [payload, supplied] = token.split('.');
  if (!matchesSignature(supplied, sign('download:' + payload, config))) return null;
  try {
    const result = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!validSlug(result.slug) || !Number.isSafeInteger(result.edition) || result.edition < 1 ||
        !sessionPattern.test(result.sessionId) || !Number.isSafeInteger(result.exp) ||
        result.exp <= Math.floor(now / 1000)) return null;
    return result;
  } catch {
    return null;
  }
}

export async function stripeRequest(config, path, {data} = {}) {
  const headers = {Authorization: 'Bearer ' + config.stripeKey, 'Stripe-Version': '2025-04-30.basil'};
  if (data) headers['Content-Type'] = 'application/x-www-form-urlencoded';
  let response;
  try {
    response = await fetch('https://api.stripe.com/v1' + path, {
      method: data ? 'POST' : 'GET',
      headers,
      body: data,
      signal: AbortSignal.timeout(10000)
    });
  } catch {
    throw error(503, unavailable);
  }
  if (!response.ok) throw error(response.status === 404 && !data ? 404 : 503, unavailable);
  return response.json();
}

export function checkoutFields(product, config) {
  const url = config.origin + pagePath(product.slug);
  return new URLSearchParams({
    mode: 'payment',
    'adaptive_pricing[enabled]': 'false',
    'payment_method_types[0]': 'card',
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': product.currency,
    'line_items[0][price_data][unit_amount]': String(product.amount_minor),
    'line_items[0][price_data][product_data][name]': product.title,
    'line_items[0][price_data][product_data][metadata][otc_purpose]': scope,
    'line_items[0][price_data][product_data][metadata][otc_slug]': product.slug,
    'line_items[0][price_data][product_data][metadata][otc_edition]': String(product.edition),
    'metadata[otc_purpose]': scope,
    'metadata[otc_slug]': product.slug,
    'metadata[otc_edition]': String(product.edition),
    'metadata[otc_pdf_sha256]': product.pdf_hash,
    success_url: url + '?session_id={CHECKOUT_SESSION_ID}',
    cancel_url: url
  });
}

export function verifyPaidSession(session, id, product, config) {
  const items = session.line_items?.data;
  const item = items?.[0];
  const productMetadata = item?.price?.product?.metadata;
  const charge = session.payment_intent?.latest_charge;
  const expectedEdition = String(product.edition);
  return session.id === id && session.livemode === (config.mode === 'live') &&
    id.startsWith('cs_' + config.mode + '_') && session.mode === 'payment' &&
    session.status === 'complete' && session.payment_status === 'paid' &&
    session.currency === product.currency && session.amount_total === product.amount_minor &&
    session.metadata?.otc_purpose === scope && session.metadata.otc_slug === product.slug &&
    session.metadata.otc_edition === expectedEdition && session.metadata.otc_pdf_sha256 === product.pdf_hash &&
    session.line_items?.has_more === false && items?.length === 1 && item?.quantity === 1 &&
    item.currency === product.currency && item.amount_total === product.amount_minor &&
    item.price?.currency === product.currency && item.price.unit_amount === product.amount_minor &&
    productMetadata?.otc_purpose === scope && productMetadata.otc_slug === product.slug &&
    productMetadata.otc_edition === expectedEdition &&
    charge?.paid === true && charge.refunded === false && charge.amount_refunded === 0 &&
    charge.currency === product.currency && charge.amount_captured === product.amount_minor;
}

export async function sessionById(config, request, id) {
  const expand = new URLSearchParams();
  expand.append('expand[]', 'line_items.data.price.product');
  expand.append('expand[]', 'payment_intent.latest_charge');
  return request(config, '/checkout/sessions/' + encodeURIComponent(id) + '?' + expand);
}

export function checkedProduct(row, slug, edition) {
  return row && row.slug === slug && row.edition === edition && row.reviewed === true &&
    row.currency === 'hkd' && /^[a-f0-9]{64}$/.test(row.pdf_hash || '') &&
    Number.isSafeInteger(row.amount_minor) && row.amount_minor >= 400;
}

function apiHeaders(res) {
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
}

export function checkoutHandler({
  store, request = stripeRequest, env = process.env, clock = Date.now, readBody = readCheckoutJson
}) {
  return async (req, res) => {
    apiHeaders(res);
    if (req.method !== 'GET' && req.method !== 'POST') {
      res.setHeader('Allow', 'GET, POST');
      return res.status(405).end();
    }

    const config = checkoutConfig(env);
    try {
      if (req.method === 'GET' && req.query?.token !== undefined) {
        const token = config && parseDownloadToken(req.query.token, config, clock());
        if (!token) throw error(404, '下載連結無效或已過期。');
        const row = await store.edition(config, token.slug, token.edition);
        if (!checkedProduct(row, token.slug, token.edition)) throw error(404, '下載連結無效或已過期。');
        const session = await sessionById(config, request, token.sessionId);
        if (!verifyPaidSession(session, token.sessionId, row, config)) throw error(404, '未找到有效付款。');
        const pdf = await store.pdf(config, row.slug, row.edition, row.pdf_hash);
        if (!pdf || !pdf.subarray(0, 5).equals(Buffer.from('%PDF-'))) throw error(503, unavailable);
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename="OTC-' + row.slug + '-v' + row.edition + '.pdf"');
        return res.end(pdf);
      }

      if (req.method === 'GET') {
        const slug = req.query?.slug;
        if (!validSlug(slug)) throw error(400, '找不到此資料。');
        const row = config && await store.active(config, slug);
        return res.json({available: Boolean(row && checkedProduct(row, slug, row.edition))});
      }

      const {slug, sessionId} = (await readBody(req)) || {};
      if (!validSlug(slug)) throw error(400, '找不到此資料。');
      if (!config) throw error(503, checkoutClosed);
      if (req.headers.origin !== config.origin) throw error(403, '請從 OTC 商品頁重新開啟此連結。');

      if (sessionId !== undefined) {
        if (typeof sessionId !== 'string' || !sessionPattern.test(sessionId) ||
            !sessionId.startsWith('cs_' + config.mode + '_') || !hasCheckoutProof(req, sessionId, config)) {
          throw error(403, '請在原本付款的瀏覽器開啟下載。');
        }
        const session = await sessionById(config, request, sessionId);
        const edition = Number(session.metadata?.otc_edition);
        if (!Number.isSafeInteger(edition) || edition < 1) throw error(409, '未找到有效付款。');
        const row = await store.edition(config, slug, edition);
        if (!checkedProduct(row, slug, edition) || !verifyPaidSession(session, sessionId, row, config)) {
          throw error(409, '未找到有效付款。');
        }
        return res.json({downloadUrl: apiPath + '?token=' + downloadToken(slug, edition, sessionId, config, clock())});
      }

      const row = await store.active(config, slug);
      if (!row || !checkedProduct(row, slug, row.edition)) throw error(409, checkoutClosed);
      if (config.mode === 'live' && (await request(config, '/account')).id !== stripeAccount) throw error(503, unavailable);
      const session = await request(config, '/checkout/sessions', {data: checkoutFields(row, config)});
      const id = session.id;
      if (typeof id !== 'string' || !sessionPattern.test(id) || !id.startsWith('cs_' + config.mode + '_') ||
          session.livemode !== (config.mode === 'live') ||
          typeof session.url !== 'string' || !session.url.startsWith('https://checkout.stripe.com/')) {
        throw error(503, unavailable);
      }
      res.setHeader('Set-Cookie', proofCookieName(id) + '=' + sign('checkout:' + id, config) +
        '; Max-Age=604800; Path=/api/past-paper-checkout; Secure; HttpOnly; SameSite=Lax');
      return res.json({checkoutUrl: session.url});
    } catch (err) {
      if (err instanceof CheckoutError || err instanceof PastPaperRequestError) {
        return res.status(err.status).json({error: err.message});
      }
      return res.status(503).json({error: unavailable});
    }
  };
}
