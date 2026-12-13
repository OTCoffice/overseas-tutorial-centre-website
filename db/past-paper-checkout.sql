CREATE SCHEMA IF NOT EXISTS otc_past_papers;

CREATE TABLE IF NOT EXISTS otc_past_papers.editions (
  slug text NOT NULL CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' AND length(slug) <= 80),
  edition integer NOT NULL CHECK (edition > 0),
  title text NOT NULL CHECK (length(title) BETWEEN 1 AND 120),
  amount_minor integer NOT NULL CHECK (amount_minor BETWEEN 400 AND 9999999),
  currency text NOT NULL DEFAULT 'hkd' CHECK (currency = 'hkd'),
  pdf bytea CHECK (octet_length(pdf) BETWEEN 5 AND 3145728 AND substring(pdf FROM 1 FOR 5) = '\x255044462d'::bytea),
  codex_review_sha256 text CHECK (codex_review_sha256 ~ '^[a-f0-9]{64}$'),
  gemini_review_sha256 text CHECK (gemini_review_sha256 ~ '^[a-f0-9]{64}$'),
  on_sale boolean NOT NULL DEFAULT false,
  PRIMARY KEY (slug, edition),
  CHECK (
    NOT on_sale OR (
      pdf IS NOT NULL AND
      codex_review_sha256 IS NOT NULL AND codex_review_sha256 = encode(sha256(pdf), 'hex') AND
      gemini_review_sha256 IS NOT NULL AND gemini_review_sha256 = encode(sha256(pdf), 'hex')
    )
  )
);

CREATE UNIQUE INDEX IF NOT EXISTS past_paper_one_current_edition
ON otc_past_papers.editions (slug) WHERE on_sale;

INSERT INTO otc_past_papers.editions (slug, edition, title, amount_minor)
VALUES ('hsuhk-fin2001', 1, 'FIN2001 財務管理原創溫習包', 400)
ON CONFLICT (slug, edition) DO NOTHING;

-- The application role can read these private rows to serve paid downloads.
-- An editor uploads each new PDF as its own edition and records both reviews.

CREATE TABLE IF NOT EXISTS otc_past_papers.deliveries (
  session_id text PRIMARY KEY,
  slug text NOT NULL,
  edition integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  sending_until timestamptz NOT NULL,
  sent_at timestamptz,
  provider_message_id text,
  FOREIGN KEY (slug, edition) REFERENCES otc_past_papers.editions (slug, edition)
);
