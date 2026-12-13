import {createHmac} from 'node:crypto';
import {
  checkedProduct, checkoutConfig, downloadToken, matchesSignature,
  sessionById, stripeRequest, verifyPaidSession
} from './past-paper-checkout.mjs';

const maximumBodyBytes = 512 * 1024;
const deliveryLifetimeSeconds = 7 * 24 * 3600;

export function verifyStripeEvent(rawBody, signature, secret, now) {
  if (typeof signature !== 'string' || signature.length > 3000 || !secret) return null;
  const parts = signature.split(',').map((part) => part.split('='));
  const timestamp = parts.find(([label]) => label === 't')?.[1];
  if (!/^\d+$/.test(timestamp || '') || Math.abs(Math.floor(now / 1000) - Number(timestamp)) > 300) return null;
  const expected = createHmac('sha256', secret).update(timestamp + '.').update(rawBody).digest('hex');
  if (!parts.some(([label, value]) => label === 'v1' && matchesSignature(value, expected))) return null;
  try {
    return JSON.parse(rawBody.toString('utf8'));
  } catch {
    return null;
  }
}

async function rawStripeBody(req) {
  const chunks = [];
  let total = 0;
  for await (const item of req) {
    const chunk = Buffer.from(item);
    total += chunk.length;
    if (total > maximumBodyBytes) throw new Error('Stripe event too large');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

async function sendReceipt(env, {email, id, url}) {
  const domain = env.RESEND_EMAIL_DOMAIN || 'overseasuk.com';
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    signal: AbortSignal.timeout(8000),
    headers: {
      Authorization: 'Bearer ' + env.RESEND_API_KEY,
      'Content-Type': 'application/json',
      'Idempotency-Key': 'otc-past-paper-' + id
    },
    body: JSON.stringify({
      from: 'OTC 學習資料 <notifications@' + domain + '>',
      to: [email],
      reply_to: 'office@overseasuk.com',
      subject: '你的 OTC 資料已可下載',
      text: '多謝購買 OTC 學習資料。\n\n下載 PDF（連結有效 7 天）\n' +
        url + '\n\n如需協助，請回覆此電郵。'
    })
  });
  if (!response.ok) throw new Error('Receipt provider rejected request');
  const result = await response.json();
  if (!result.id) throw new Error('Receipt provider did not return a message ID');
  return result.id;
}

export function webhookHandler({
  store, request = stripeRequest, send = sendReceipt, env = process.env, clock = Date.now
}) {
  return async (req, res) => {
    res.setHeader('Cache-Control', 'private, no-store');
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return res.status(405).end();
    }

    const config = checkoutConfig(env);
    if (!config?.webhookSecret || !env.RESEND_API_KEY) return res.status(503).end();

    let event;
    try {
      const raw = await rawStripeBody(req);
      event = verifyStripeEvent(raw, req.headers['stripe-signature'], config.webhookSecret, clock());
    } catch {
      return res.status(400).end();
    }
    if (!event) return res.status(400).end();

    const summary = event.data?.object;
    if (event.livemode !== (config.mode === 'live') ||
        !['checkout.session.completed', 'checkout.session.async_payment_succeeded'].includes(event.type) ||
        summary?.metadata?.otc_purpose !== 'otc_past_paper') {
      return res.status(200).end();
    }

    const id = summary.id;
    const slug = summary.metadata.otc_slug;
    const edition = Number(summary.metadata.otc_edition);
    if (typeof id !== 'string' || !/^cs_(test|live)_[A-Za-z0-9]{10,240}$/.test(id) ||
        typeof slug !== 'string' || slug.length > 80 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ||
        !Number.isSafeInteger(edition) || edition < 1) {
      return res.status(400).end();
    }

    try {
      const product = await store.edition(config, slug, edition);
      if (!checkedProduct(product, slug, edition)) return res.status(503).end();
      const session = await sessionById(config, request, id);
      if (!verifyPaidSession(session, id, product, config)) {
        return res.status(session.payment_status === 'paid' && !session.payment_intent?.latest_charge ?
          503 : 200).end();
      }

      const email = session.customer_details?.email;
      if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(503).end();

      const delivery = await store.claimDelivery(config, id, slug, edition);
      if (delivery.sent) return res.status(200).end();
      if (!delivery.createdAt) return res.status(503).end();
      const issuedAt = new Date(delivery.createdAt).getTime();
      const token = downloadToken(slug, edition, id, config, issuedAt, deliveryLifetimeSeconds);
      const url = config.origin + '/api/past-paper-checkout/?token=' + token;
      const providerId = await send(env, {email, id, url});
      await store.finishDelivery(config, id, providerId);
      return res.status(200).end();
    } catch {
      return res.status(503).end();
    }
  };
}
