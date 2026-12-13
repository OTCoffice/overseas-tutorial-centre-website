import {neon} from '@neondatabase/serverless';

let connection;
let connectionUrl;

function sql(config) {
  if (!connection || connectionUrl !== config.databaseUrl) {
    connectionUrl = config.databaseUrl;
    connection = neon(connectionUrl);
  }
  return connection;
}

export const pastPaperStore = {
  async active(config, slug) {
    const rows = await sql(config)`
      SELECT slug, edition, title, amount_minor, currency, codex_review_sha256 AS pdf_hash, true AS reviewed
      FROM otc_past_papers.editions WHERE slug = ${slug} AND on_sale
    `;
    return rows[0];
  },

  async edition(config, slug, edition) {
    const rows = await sql(config)`
      SELECT slug, edition, amount_minor, currency, codex_review_sha256 AS pdf_hash,
        coalesce(codex_review_sha256 = encode(sha256(pdf), 'hex')
             AND gemini_review_sha256 = codex_review_sha256, false) AS reviewed
      FROM otc_past_papers.editions WHERE slug = ${slug} AND edition = ${edition}
    `;
    return rows[0];
  },

  async pdf(config, slug, edition, hash) {
    const rows = await sql(config)`
      SELECT encode(pdf, 'base64') AS encoded
      FROM otc_past_papers.editions
      WHERE slug = ${slug} AND edition = ${edition}
        AND encode(sha256(pdf), 'hex') = ${hash}
    `;
    return rows[0]?.encoded ? Buffer.from(rows[0].encoded, 'base64') : null;
  },

  async claimDelivery(config, id, slug, edition) {
    const rows = await sql(config)`
      INSERT INTO otc_past_papers.deliveries AS delivery (session_id, slug, edition, sending_until)
      VALUES (${id}, ${slug}, ${edition}, now() + interval '1 minute')
      ON CONFLICT (session_id) DO UPDATE SET sending_until = excluded.sending_until
        WHERE delivery.sending_until <= now() AND delivery.sent_at IS NULL
      RETURNING created_at
    `;
    if (rows[0]) return {createdAt: rows[0].created_at};
    const existing = await sql(config)`
      SELECT sent_at FROM otc_past_papers.deliveries WHERE session_id = ${id}
    `;
    return {sent: Boolean(existing[0]?.sent_at)};
  },

  async finishDelivery(config, id, providerId) {
    await sql(config)`
      UPDATE otc_past_papers.deliveries SET sent_at = now(), provider_message_id = ${providerId}
      WHERE session_id = ${id} AND sent_at IS NULL
    `;
  }
};
