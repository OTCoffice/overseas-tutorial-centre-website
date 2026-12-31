import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createHmac} from 'node:crypto';
import {readFileSync, readdirSync} from 'node:fs';
import {Readable} from 'node:stream';
import {checkoutConfig, checkoutHandler} from '../lib/past-paper-checkout.mjs';
import {webhookHandler} from '../lib/past-paper-webhook.mjs';

const slug = 'hsuhk-fin2001';
const origin = 'https://overseasuk.com';
const id = 'cs_test_ExampleCheckout12345';
const checkoutUrl = 'https://checkout.stripe.com/c/pay/' + id;
const draft = {slug, edition: 1, title: 'FIN2001', amount_minor: 400, currency: 'hkd', reviewed: false};
const product = {...draft, reviewed: true, pdf_hash: 'a'.repeat(64)};
const env = {
  OTC_PAST_PAPERS_CHECKOUT: 'test',
  OTC_PAST_PAPERS_STRIPE_KEY: 'rk_test_example',
  OTC_PAST_PAPERS_DATABASE_URL: 'postgresql://test.invalid/otc_education',
  OTC_PAST_PAPERS_DOWNLOAD_SECRET: 'a'.repeat(32)
};

const metadata = {otc_purpose: 'otc_past_paper', otc_slug: slug, otc_edition: '1', otc_pdf_sha256: product.pdf_hash};

function paidSession() {
  return {
    id, mode: 'payment', livemode: false, status: 'complete', payment_status: 'paid',
    currency: 'hkd', amount_total: 400, metadata: {...metadata},
    line_items: {has_more: false, data: [{
      currency: 'hkd', quantity: 1, amount_total: 400,
      price: {currency: 'hkd', unit_amount: 400, product: {metadata: {...metadata}}}
    }]},
    payment_intent: {latest_charge: {
      paid: true, refunded: false, amount_refunded: 0, currency: 'hkd', amount_captured: 400
    }}
  };
}

function response() {
  return {
    code: 200, headers: {}, payload: undefined,
    setHeader(key, value) { this.headers[key] = value; },
    status(code) { this.code = code; return this; },
    json(payload) { this.payload = payload; return this; },
    end(payload) { this.payload = payload; return this; }
  };
}

function fake({
  active = product, retrieved = paidSession(), environment = env,
  edition = product, pdf = Buffer.from('%PDF-1.7'),
  created = {id, livemode: false, url: checkoutUrl}
} = {}) {
  const stripe = [];
  const calls = [];
  let now = 1797200000000;
  const handler = checkoutHandler({
    env: environment, clock: () => now, readBody: (req) => req.body,
    store: {
      async active() { calls.push('active'); return active; },
      async edition() { calls.push('edition'); return edition; },
      async pdf(config, askedSlug, askedEdition, hash) {
        assert.deepEqual([askedSlug, askedEdition, hash], [slug, 1, product.pdf_hash]);
        calls.push('pdf');
        return pdf;
      }
    },
    request: async (config, path, options) => {
      stripe.push({path, options});
      return options?.data ? created : retrieved;
    }
  });
  return {
    stripe, calls,
    advance: (millis) => { now += millis; },
    pauseSales: () => { active = null; },
    async call(req) {
      const res = response();
      await handler({headers: {origin}, method: 'POST', body: {slug}, ...req}, res);
      return res;
    }
  };
}

test('defaults closed and does not consult Stripe or the database', async () => {
  const app = fake({environment: {}});
  assert.deepEqual((await app.call({method: 'GET', query: {slug}})).payload, {available: false});
  assert.equal((await app.call()).code, 503);
  assert.deepEqual(app.stripe, []);
  assert.deepEqual(app.calls, []);
});

test('live mode cannot accidentally use a test key, preview, or another origin', () => {
  const liveEnv = {...env, OTC_PAST_PAPERS_CHECKOUT: 'live', OTC_PAST_PAPERS_STRIPE_KEY: 'rk_live_example'};
  assert.equal(checkoutConfig({...liveEnv, VERCEL_ENV: 'preview'}), null);
  assert.equal(checkoutConfig({...liveEnv, VERCEL_ENV: 'production', OTC_PAST_PAPERS_ORIGIN: 'https://elsewhere.invalid'}), null);
  assert.equal(checkoutConfig({...env, OTC_PAST_PAPERS_STRIPE_KEY: 'rk_live_example'}), null);
  assert.equal(checkoutConfig({...liveEnv, VERCEL_ENV: 'production'}), null);
  assert.equal(checkoutConfig({
    ...liveEnv, VERCEL_ENV: 'production',
    OTC_PAST_PAPERS_WEBHOOK_SECRET: 'whsec_example', RESEND_API_KEY: 'example'
  }).mode, 'live');
});

test('draft / incomplete review cannot create a session', async () => {
  const app = fake({active: draft});
  assert.deepEqual((await app.call({method: 'GET', query: {slug}})).payload, {available: false});
  assert.equal((await app.call()).code, 409);
  assert.deepEqual(app.stripe, []);
});

test('creates one fixed HKD 400 minor-unit checkout and issues a browser proof cookie', async () => {
  const app = fake();
  const res = await app.call({body: {slug, amount: 1, currency: 'usd', redirect: 'https://elsewhere.invalid/'}});
  assert.equal(res.code, 200);
  assert.deepEqual(res.payload, {checkoutUrl});
  assert.match(res.headers['Set-Cookie'], /; Secure; HttpOnly; SameSite=Lax$/);
  assert.match(res.headers['Cache-Control'], /no-store/);
  assert.equal(app.stripe.length, 1);
  const params = app.stripe[0].options.data;
  assert.equal(params.get('line_items[0][price_data][currency]'), 'hkd');
  assert.equal(params.get('line_items[0][price_data][unit_amount]'), '400');
  assert.equal(params.get('adaptive_pricing[enabled]'), 'false');
  assert.equal(params.get('success_url'), origin + '/past-papers/' + slug + '/?session_id={CHECKOUT_SESSION_ID}');
});

test('rejects an unrelated origin, untrusted checkout redirect, and missing browser proof', async () => {
  const app = fake();
  assert.equal((await app.call({headers: {origin: 'https://elsewhere.invalid'}})).code, 403);
  assert.equal((await app.call({body: {slug, sessionId: id}})).code, 403);
  assert.equal((await app.call({body: {slug, sessionId: ['anything']}})).code, 403);
  assert.equal(app.stripe.length, 0);
  const untrusted = fake({created: {id, livemode: false, url: 'https://checkout.stripe.com.elsewhere.invalid/' }});
  assert.equal((await untrusted.call()).code, 503);
});

async function verify(app) {
  const created = await app.call();
  return app.call({headers: {origin, cookie: created.headers['Set-Cookie'].split(';')[0]}, body: {slug, sessionId: id}});
}

test('paid return grants a time-limited private PDF download, also if further sales pause', async () => {
  const retrieved = paidSession();
  const app = fake({retrieved});
  const confirmation = await verify(app);
  assert.equal(confirmation.code, 200);
  app.pauseSales();
  assert.deepEqual((await app.call({method: 'GET', query: {slug}})).payload, {available: false});
  const link = new URL(confirmation.payload.downloadUrl, origin);
  assert.equal(link.pathname, '/api/past-paper-checkout/');
  const token = link.searchParams.get('token');
  const verified = await app.call({method: 'GET', query: {token}});
  assert.equal(verified.code, 200);
  assert.equal(String(verified.payload), '%PDF-1.7');
  assert.equal(verified.headers['Content-Type'], 'application/pdf');
  assert.match(verified.headers['Content-Disposition'], /^attachment;/);
  assert.equal((await app.call({method: 'GET', query: {token: 'x' + token}})).code, 404);
  retrieved.payment_intent.latest_charge.amount_refunded = 400;
  assert.equal((await app.call({method: 'GET', query: {token}})).code, 404);
  retrieved.payment_intent.latest_charge.amount_refunded = 0;
  app.advance(15 * 60000);
  assert.equal((await app.call({method: 'GET', query: {token}})).code, 404);
});

test('never grants a download for unpaid, mismatched, refunded, or cross-mode checkout', async () => {
  const mutations = [
    (value) => { value.payment_status = 'unpaid'; },
    (value) => { value.currency = 'usd'; },
    (value) => { value.amount_total = 401; },
    (value) => { value.metadata.otc_purpose = 'wrong'; },
    (value) => { value.metadata.otc_slug = 'other'; },
    (value) => { value.metadata.otc_pdf_sha256 = 'b'.repeat(64); },
    (value) => { value.line_items.has_more = true; },
    (value) => { value.line_items.data[0].price.product.metadata.otc_slug = 'other'; },
    (value) => { value.line_items.data[0].quantity = 2; },
    (value) => { value.payment_intent.latest_charge.amount_refunded = 1; },
    (value) => { value.livemode = true; }
  ];
  for (const mutate of mutations) {
    const retrieved = paidSession();
    mutate(retrieved);
    assert.equal((await verify(fake({retrieved}))).code, 409);
  }
  assert.equal((await verify(fake({edition: draft}))).code, 409);
});

function signedEvent({valid = true, timestamp, type = 'checkout.session.completed'} = {}) {
  const now = 1797200000000;
  const payload = Buffer.from(JSON.stringify({
    livemode: false, type, data: {object: {id, metadata}}
  }));
  const unixTime = timestamp ?? Math.floor(now / 1000);
  const mac = createHmac('sha256', 'whsec_example').update(unixTime + '.').update(payload).digest('hex');
  const req = Object.assign(Readable.from([payload]), {
    method: 'POST', headers: {
      'content-type': 'application/json',
      'stripe-signature': 't=' + unixTime + ',v1=' + (valid ? mac : 'bad')
    }
  });
  Object.defineProperty(req, 'body', {get() { throw new Error('Premature JSON parsing'); }});
  return req;
}

function mockWebhook({unpaid = false, busy = false} = {}) {
  let sent = false;
  const receipts = [];
  const retrieved = {...paidSession(), customer_details: {email: 'reader@example.net'}};
  if (unpaid) retrieved.payment_status = 'unpaid';
  const handler = webhookHandler({
    env: {...env, OTC_PAST_PAPERS_WEBHOOK_SECRET: 'whsec_example', RESEND_API_KEY: 'example'},
    clock: () => 1797200000000,
    request: async () => retrieved,
    send: async (config, data) => {
      receipts.push(data);
      return 'test-provider-id';
    },
    store: {
      edition: async () => product,
      claimDelivery: async () => sent ? {sent: true} : busy ? {} : {createdAt: '2026-12-13T00:00:00Z'},
      finishDelivery: async (config, receiptId, providerId) => {
        assert.equal(receiptId, id);
        assert.equal(providerId, 'test-provider-id');
        sent = true;
      }
    }
  });
  return {receipts, async handle(req) {
    const res = response();
    await handler(req, res);
    return res.code;
  }};
}

test('signed paid webhook sends one receipt without a browser and ignores repeats', async () => {
  const webhook = mockWebhook();
  assert.equal(await webhook.handle(signedEvent()), 200);
  assert.equal(await webhook.handle(signedEvent()), 200);
  assert.equal(webhook.receipts.length, 1);
  assert.equal(webhook.receipts[0].email, 'reader@example.net');
  assert.equal(new URL(webhook.receipts[0].url).pathname, '/api/past-paper-checkout/');
});

test('webhook rejects stale and invalid signatures, and never delivers unpaid checkouts', async () => {
  const webhook = mockWebhook({unpaid: true});
  assert.equal(await webhook.handle(signedEvent({valid: false})), 400);
  assert.equal(await webhook.handle(signedEvent({timestamp: 10000})), 400);
  assert.equal(await webhook.handle(signedEvent({type: 'invoice.paid'})), 200);
  assert.equal(await webhook.handle(signedEvent()), 200);
  assert.equal(webhook.receipts.length, 0);
});

test('concurrent or retryable webhook processing never sends a second email', async () => {
  const webhook = mockWebhook({busy: true});
  assert.equal(await webhook.handle(signedEvent()), 503);
  assert.equal(webhook.receipts.length, 0);
});

test('checkout reads only bounded JSON bytes from the shared API request', async () => {
  const handler = checkoutHandler({env: {}, store: {}});
  const run = async (chunks, headers) => {
    const req = Object.assign(Readable.from(chunks), {method: 'POST', headers});
    Object.defineProperty(req, 'body', {get() { throw new Error('Unexpected Vercel body getter'); }});
    const res = response();
    await handler(req, res);
    return res.code;
  };
  const json = {'content-type': 'application/json; charset=utf-8'};
  assert.equal(await run(['{"slug":', '"hsuhk-fin2001"}'], json), 503);
  assert.equal(await run(['{"slug":'], json), 400);
  assert.equal(await run(['[]'], json), 400);
  assert.equal(await run(['{}'], {'content-type': 'text/plain'}), 415);
  assert.equal(await run(['x'.repeat(4097)], json), 413);
  assert.equal(await run(['{}'], {...json, 'content-length': '4097'}), 413);
});

test('both public payment routes reuse the invoice function within the function limit', () => {
  const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url)));
  const routes = ['past-paper-checkout', 'past-paper-webhook'];
  for (const route of routes) {
    assert.equal(config.rewrites.find((entry) => entry.source === '/api/' + route + '/')?.destination,
      '/api/client-invoices/?_otcPaymentRoute=' + route);
  }
  const functions = readdirSync(new URL('../api/', import.meta.url)).filter((name) => name.endsWith('.js'));
  assert.equal(functions.includes('client-invoices.js'), true);
  assert.equal(functions.some((name) => routes.includes(name.slice(0, -3))), false);
  assert.ok(functions.length <= 12);
});
test('claimable sandbox credentials are accepted only in test mode',()=>{assert.equal(checkoutConfig({...env,OTC_PAST_PAPERS_STRIPE_KEY:'rkcs_test_synthetic'}).mode,'test');assert.equal(checkoutConfig({...env,OTC_PAST_PAPERS_CHECKOUT:'live',VERCEL_ENV:'production',OTC_PAST_PAPERS_STRIPE_KEY:'rkcs_test_synthetic',OTC_PAST_PAPERS_WEBHOOK_SECRET:'whsec_synthetic',RESEND_API_KEY:'synthetic'}),null);assert.equal(checkoutConfig({...env,OTC_PAST_PAPERS_STRIPE_KEY:'rkcs_live_synthetic'}),null)});
