CREATE TABLE IF NOT EXISTS cms_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_type text NOT NULL CHECK (post_type IN ('article', 'event', 'gallery')),
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  summary text NOT NULL DEFAULT '',
  body text NOT NULL DEFAULT '',
  media_key text,
  youtube_url text,
  event_start timestamptz,
  event_end timestamptz,
  location text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz
);

CREATE INDEX IF NOT EXISTS cms_posts_public_listing_idx
  ON cms_posts (post_type, published_at DESC)
  WHERE status = 'published';

CREATE INDEX IF NOT EXISTS cms_posts_events_idx
  ON cms_posts (event_start)
  WHERE post_type = 'event';

CREATE TABLE IF NOT EXISTS cms_social_settings (
  id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  facebook_page_url text NOT NULL DEFAULT '',
  youtube_channel_url text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO cms_social_settings (id)
VALUES (1)
ON CONFLICT (id) DO NOTHING;
