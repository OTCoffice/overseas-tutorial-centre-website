module.exports = async function handler(req, res) {
  const [{checkoutHandler}, {pastPaperStore}] = await Promise.all([
    import('../lib/past-paper-checkout.mjs'),
    import('../lib/past-paper-store.mjs')
  ]);
  return checkoutHandler({store: pastPaperStore})(req, res);
};
