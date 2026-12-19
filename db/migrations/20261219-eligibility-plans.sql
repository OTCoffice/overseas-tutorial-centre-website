-- Application access is mediated by existing verified Neon Auth identity.
CREATE TABLE IF NOT EXISTS public.otc_portal_eligibility_plans (
 user_id text PRIMARY KEY,
 data jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(data)='object' AND octet_length(data::text)<=262144),
 revision integer NOT NULL DEFAULT 0 CHECK(revision>=0),
 review_status text NOT NULL DEFAULT '待顧問核對' CHECK(review_status IN ('待顧問核對','待客戶補件','已核對初步方案')),
 review_note text NOT NULL DEFAULT '' CHECK(char_length(review_note)<=3000),
 updated_at timestamptz NOT NULL DEFAULT now(), reviewed_at timestamptz
);
