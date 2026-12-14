module.exports = async function handler(req, res) {
  const route = req.query?._otcPaymentRoute;

  // Vercel forwards the two public aliases here to stay within its function limit.
  // Route before accessing req.body so the webhook retains the exact signed bytes.
  if (route === 'past-paper-checkout') {
    const [{checkoutHandler}, {pastPaperStore}] = await Promise.all([
      import('../lib/past-paper-checkout.mjs'),
      import('../lib/past-paper-store.mjs')
    ]);
    return checkoutHandler({store: pastPaperStore})(req, res);
  }

  if (route === 'past-paper-webhook') {
    const [{webhookHandler}, {pastPaperStore}] = await Promise.all([
      import('../lib/past-paper-webhook.mjs'),
      import('../lib/past-paper-store.mjs')
    ]);
    return webhookHandler({store: pastPaperStore})(req, res);
  }

  const {identity, fail} = await import('../lib/client-auth.mjs');
  const {liveInvoices} = await import('../lib/client-invoices.mjs');
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Vary', 'Cookie');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).end();
  }
  try {
    const user = await identity(req);
    return res.json(await liveInvoices(user));
  } catch (error) {
    return fail(res, error);
  }
};
