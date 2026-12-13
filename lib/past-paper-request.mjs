export class PastPaperRequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export async function readRequestBytes(req, maximumBodyBytes) {
  const tooLarge = new PastPaperRequestError(413, '付款請求格式或大小不符。');
  if (Number(req.headers['content-length']) > maximumBodyBytes) {
    req.resume();
    throw tooLarge;
  }

  const chunks = [];
  let total = 0;
  for await (const item of req.iterator({destroyOnReturn: false})) {
    const chunk = Buffer.from(item);
    total += chunk.length;
    if (total > maximumBodyBytes) {
      req.resume();
      throw tooLarge;
    }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

export async function readCheckoutJson(req) {
  const header = req.headers['content-type'];
  if (typeof header !== 'string' || header.split(';', 1)[0].trim().toLowerCase() !== 'application/json') {
    req.resume();
    throw new PastPaperRequestError(415, '付款請求格式不符。');
  }
  const bytes = await readRequestBytes(req, 4096);
  try {
    const data = JSON.parse(bytes.toString('utf8'));
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error();
    return data;
  } catch {
    throw new PastPaperRequestError(400, '付款請求格式不符。');
  }
}
