(() => {
  const controls = document.querySelector('[data-finance-product]');
  if (!controls) return;

  const endpoint = '/api/past-paper-checkout/';
  const slug = controls.dataset.financeProduct;
  const buy = controls.querySelector('[data-finance-buy]');
  const download = controls.querySelector('[data-finance-download]');
  const retry = controls.querySelector('[data-finance-retry]');
  const status = document.getElementById('finance-status');
  const currentUrl = new URL(window.location.href);
  const sessionId = currentUrl.searchParams.get('session_id');
  if (sessionId !== null) {
    currentUrl.searchParams.delete('session_id');
    window.history.replaceState(window.history.state, '', currentUrl);
  }

  async function request(data) {
    const response = data
      ? await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      : await fetch(endpoint + '?' + new URLSearchParams({ slug }), { cache: 'no-store' });
    if (!response.ok) throw new Error('Payment service unavailable');
    return response.json();
  }

  async function checkAvailability() {
    buy.disabled = true;
    try {
      const result = await request();
      buy.disabled = result.available !== true;
      status.textContent = buy.disabled ? '暫未開放購買。' : '付款後可下載 PDF。';
    } catch {
      status.textContent = '暫未開放購買。';
    }
  }

  async function confirmPayment() {
    buy.hidden = true;
    retry.hidden = true;
    download.hidden = true;
    status.textContent = '正在核對付款。';
    try {
      const result = await request({ slug, sessionId });
      if (typeof result.downloadUrl !== 'string' || !result.downloadUrl) throw new Error('Missing download');
      const link = new URL(result.downloadUrl, window.location.origin);
      if (link.origin !== window.location.origin || link.pathname !== endpoint || !link.searchParams.get('token')) {
        throw new Error('Invalid download address');
      }
      download.href = link.href;
      download.hidden = false;
      status.textContent = '付款已確認。';
      download.focus();
    } catch {
      retry.hidden = false;
      status.textContent = '暫未能確認付款。若你已付款，請重新核對。';
    }
  }

  buy.addEventListener('click', async () => {
    buy.disabled = true;
    status.textContent = '正在前往 Stripe 結帳。';
    try {
      const result = await request({ slug });
      const checkout = new URL(result.checkoutUrl);
      if (checkout.origin !== 'https://checkout.stripe.com') throw new Error('Invalid checkout address');
      window.location.assign(checkout.href);
    } catch {
      buy.disabled = false;
      status.textContent = '暫未能開啟結帳。請重試。';
    }
  });

  retry.addEventListener('click', confirmPayment);
  window.addEventListener('pageshow', event => {
    if (event.persisted && !sessionId) checkAvailability();
  });

  if (sessionId) confirmPayment();
  else checkAvailability();
})();
