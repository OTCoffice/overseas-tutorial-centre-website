module.exports = async function handler(req, res) {
  const [{webhookHandler}, {pastPaperStore}] = await Promise.all([
    import('../lib/past-paper-webhook.mjs'),
    import('../lib/past-paper-store.mjs')
  ]);
  return webhookHandler({store: pastPaperStore})(req, res);
};
