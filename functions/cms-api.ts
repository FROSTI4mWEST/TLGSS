import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { attachDatabasePool } from '@neon/functions';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { Pool } from 'pg';
import process from 'node:process';
import { randomUUID } from 'node:crypto';
import { validateCmsPost } from './cms-validation';

const adminEmail = process.env.CMS_ADMIN_EMAIL?.trim().toLowerCase();
const authBaseUrl = process.env.NEON_AUTH_BASE_URL;
const jwksUrl = process.env.NEON_AUTH_JWKS_URL;
const storageEndpoint = process.env.AWS_ENDPOINT_URL_S3;
const storageRegion = process.env.AWS_REGION;
const storageAccessKey = process.env.AWS_ACCESS_KEY_ID;
const storageSecretKey = process.env.AWS_SECRET_ACCESS_KEY;
const databaseUrl = process.env.DATABASE_URL;

if (!adminEmail) throw new Error('CMS_ADMIN_EMAIL is required.');
if (!authBaseUrl || !jwksUrl) throw new Error('Neon Auth is not configured for the CMS API.');
if (!databaseUrl) throw new Error('DATABASE_URL is not configured for the CMS API.');
if (!storageEndpoint || !storageRegion || !storageAccessKey || !storageSecretKey) {
  throw new Error('Neon Object Storage is not configured for the CMS API.');
}

const allowedOrigins = (process.env.CMS_ALLOWED_ORIGINS ?? '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const issuer = new URL(authBaseUrl).origin;
const jwks = createRemoteJWKSet(new URL(jwksUrl));
const bucket = 'cmsmedia';
const pool = new Pool({ connectionString: databaseUrl, max: 5 });
attachDatabasePool(pool);

const storage = new S3Client({
  region: storageRegion,
  endpoint: storageEndpoint,
  credentials: {
    accessKeyId: storageAccessKey,
    secretAccessKey: storageSecretKey,
  },
  forcePathStyle: true,
});

interface CmsPostRow {
  id: string;
  post_type: 'article' | 'event' | 'gallery';
  status: 'draft' | 'published';
  title: string;
  slug: string;
  summary: string;
  body: string;
  media_key: string | null;
  youtube_url: string | null;
  event_start: Date | null;
  event_end: Date | null;
  location: string;
  created_at: Date;
  updated_at: Date;
  published_at: Date | null;
}

function getPublicMediaUrl(key: string | null) {
  if (!key) return null;
  if (!storageEndpoint) throw new Error('Neon Object Storage is not configured for the CMS API.');
  const encodedKey = key.split('/').map(encodeURIComponent).join('/');
  return new URL(`${bucket}/${encodedKey}`, `${storageEndpoint.replace(/\/+$/, '')}/`).toString();
}

function serializePost(row: CmsPostRow) {
  const extension = row.media_key?.split('.').pop()?.toLowerCase();
  return {
    id: row.id,
    postType: row.post_type,
    status: row.status,
    title: row.title,
    slug: row.slug,
    summary: row.summary,
    body: row.body,
    mediaKey: row.media_key,
    mediaUrl: getPublicMediaUrl(row.media_key),
    mediaType: extension === 'mp4' || extension === 'webm' ? 'video' : row.media_key ? 'image' : null,
    youtubeUrl: row.youtube_url,
    eventStart: row.event_start,
    eventEnd: row.event_end,
    location: row.location,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    publishedAt: row.published_at,
  };
}

function validateExternalUrl(value: unknown, hosts: string[]) {
  if (typeof value !== 'string' || value.trim() === '') return '';
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:' || !hosts.includes(url.hostname.toLowerCase())) {
      return null;
    }
    return url.toString();
  } catch {
    return null;
  }
}

function hasExpectedFileSignature(type: string, bytes: Uint8Array) {
  if (type === 'image/jpeg') return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (type === 'image/png') {
    return bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  }
  if (type === 'image/webp') {
    return String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF' &&
      String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP';
  }
  if (type === 'video/mp4') return String.fromCharCode(...bytes.slice(4, 8)) === 'ftyp';
  if (type === 'video/webm') return bytes[0] === 0x1a && bytes[1] === 0x45 &&
    bytes[2] === 0xdf && bytes[3] === 0xa3;
  return false;
}

const app = new Hono<{ Variables: { adminId: string } }>();

app.use(
  '*',
  cors({
    origin: allowedOrigins,
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Authorization', 'Content-Type'],
    maxAge: 600,
  }),
);

app.onError((error, context) => {
  console.error('[cms-api]', error);
  return context.json({ error: 'The CMS request failed. Please try again.' }, 500);
});

app.get('/health', (context) => context.json({ status: 'ok' }));

app.get('/api/posts', async (context) => {
  const postType = context.req.query('type');
  if (postType && !['article', 'event', 'gallery'].includes(postType)) {
    return context.json({ error: 'Unsupported content type.' }, 400);
  }

  const parameters = postType ? [postType] : [];
  const typeFilter = postType ? 'AND post_type = $1' : '';
  const { rows } = await pool.query<CmsPostRow>(
    `SELECT * FROM cms_posts
     WHERE status = 'published'
       AND published_at IS NOT NULL
       AND published_at <= now()
       ${typeFilter}
     ORDER BY CASE WHEN post_type = 'event' THEN event_start END ASC NULLS LAST,
              published_at DESC
     LIMIT 100`,
    parameters,
  );
  return context.json(rows.map(serializePost));
});

app.get('/api/posts/:slug', async (context) => {
  const { rows } = await pool.query<CmsPostRow>(
    `SELECT * FROM cms_posts
     WHERE slug = $1
       AND status = 'published'
       AND published_at IS NOT NULL
       AND published_at <= now()
     LIMIT 1`,
    [context.req.param('slug')],
  );
  if (!rows[0]) return context.json({ error: 'Post not found.' }, 404);
  return context.json(serializePost(rows[0]));
});

app.get('/api/settings/social', async (context) => {
  const { rows } = await pool.query(
    `SELECT facebook_page_url AS "facebookPageUrl",
            youtube_channel_url AS "youtubeChannelUrl"
     FROM cms_social_settings WHERE id = 1`,
  );
  return context.json(rows[0] ?? { facebookPageUrl: '', youtubeChannelUrl: '' });
});

app.use('/api/admin/*', async (context, next) => {
  const authorization = context.req.header('authorization');
  const token = authorization?.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return context.json({ error: 'Sign in to manage site content.' }, 401);

  let payload;
  try {
    ({ payload } = await jwtVerify(token, jwks, {
      algorithms: ['EdDSA'],
      issuer,
      audience: issuer,
    }));
  } catch {
    return context.json({ error: 'Your admin session has expired. Please sign in again.' }, 401);
  }

  const email = typeof payload.email === 'string' ? payload.email.toLowerCase() : '';
  if (!payload.sub || email !== adminEmail || payload.emailVerified !== true) {
    return context.json({ error: 'This account is not authorized to manage the CMS.' }, 403);
  }

  context.set('adminId', payload.sub);
  await next();
});

app.get('/api/admin/posts', async (context) => {
  const { rows } = await pool.query<CmsPostRow>(
    'SELECT * FROM cms_posts ORDER BY updated_at DESC LIMIT 200',
  );
  return context.json(rows.map(serializePost));
});

app.post('/api/admin/posts', async (context) => {
  const validation = validateCmsPost(await context.req.json().catch(() => null));
  if ('error' in validation) return context.json({ error: validation.error }, 400);
  const post = validation.value;

  try {
    const { rows } = await pool.query<CmsPostRow>(
      `INSERT INTO cms_posts
        (post_type, status, title, slug, summary, body, media_key, youtube_url,
         event_start, event_end, location, published_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11,
         CASE WHEN $2 = 'published' THEN now() ELSE NULL END)
       RETURNING *`,
      [
        post.postType,
        post.status,
        post.title,
        post.slug,
        post.summary,
        post.body,
        post.mediaKey,
        post.youtubeUrl,
        post.eventStart,
        post.eventEnd,
        post.location,
      ],
    );
    return context.json(serializePost(rows[0]), 201);
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === '23505') {
      return context.json({ error: 'That URL slug is already in use.' }, 409);
    }
    throw error;
  }
});

app.put('/api/admin/posts/:id', async (context) => {
  const id = context.req.param('id');
  if (!/^[\da-f-]{36}$/i.test(id)) return context.json({ error: 'Invalid post ID.' }, 400);

  const validation = validateCmsPost(await context.req.json().catch(() => null));
  if ('error' in validation) return context.json({ error: validation.error }, 400);
  const post = validation.value;

  try {
    const { rows } = await pool.query<CmsPostRow>(
      `UPDATE cms_posts SET
         post_type = $2, status = $3, title = $4, slug = $5, summary = $6,
         body = $7, media_key = $8, youtube_url = $9, event_start = $10,
         event_end = $11, location = $12, updated_at = now(),
         published_at = CASE
           WHEN $3 = 'draft' THEN published_at
           ELSE COALESCE(published_at, now())
         END
       WHERE id = $1
       RETURNING *`,
      [
        id,
        post.postType,
        post.status,
        post.title,
        post.slug,
        post.summary,
        post.body,
        post.mediaKey,
        post.youtubeUrl,
        post.eventStart,
        post.eventEnd,
        post.location,
      ],
    );
    if (!rows[0]) return context.json({ error: 'Post not found.' }, 404);
    return context.json(serializePost(rows[0]));
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === '23505') {
      return context.json({ error: 'That URL slug is already in use.' }, 409);
    }
    throw error;
  }
});

app.delete('/api/admin/posts/:id', async (context) => {
  const id = context.req.param('id');
  if (!/^[\da-f-]{36}$/i.test(id)) return context.json({ error: 'Invalid post ID.' }, 400);

  const { rowCount } = await pool.query('DELETE FROM cms_posts WHERE id = $1', [id]);
  if (!rowCount) return context.json({ error: 'Post not found.' }, 404);
  return context.body(null, 204);
});

app.post('/api/admin/media', async (context) => {
  const form = await context.req.formData();
  const file = form.get('file');
  if (!(file instanceof File)) return context.json({ error: 'Choose a media file to upload.' }, 400);
  if (file.size === 0) return context.json({ error: 'The selected file is empty.' }, 400);
  if (file.size > 25 * 1024 * 1024) {
    return context.json({ error: 'Media files must be 25 MB or smaller.' }, 413);
  }

  const extensions: Record<string, string> = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'video/mp4': 'mp4',
    'video/webm': 'webm',
  };
  const extension = extensions[file.type];
  if (!extension) {
    return context.json({ error: 'Use a JPEG, PNG, WebP, MP4, or WebM file.' }, 415);
  }

  const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  if (!hasExpectedFileSignature(file.type, header)) {
    return context.json({ error: 'The selected file does not match its file type.' }, 415);
  }

  const key = `uploads/${randomUUID()}.${extension}`;
  await storage.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: Buffer.from(await file.arrayBuffer()),
      ContentType: file.type,
      CacheControl: 'public, max-age=31536000, immutable',
    }),
  );

  return context.json(
    {
      key,
      url: getPublicMediaUrl(key),
      mediaType: file.type.startsWith('video/') ? 'video' : 'image',
    },
    201,
  );
});

app.put('/api/admin/settings/social', async (context) => {
  const input = await context.req.json().catch(() => null);
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    return context.json({ error: 'Social settings must be an object.' }, 400);
  }

  const settings = input as Record<string, unknown>;
  const facebookPageUrl = validateExternalUrl(
    settings.facebookPageUrl,
    ['facebook.com', 'www.facebook.com', 'm.facebook.com'],
  );
  const youtubeChannelUrl = validateExternalUrl(
    settings.youtubeChannelUrl,
    ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be', 'www.youtu.be'],
  );
  if (facebookPageUrl === null) return context.json({ error: 'Enter a valid Facebook page URL.' }, 400);
  if (youtubeChannelUrl === null) return context.json({ error: 'Enter a valid YouTube channel URL.' }, 400);

  const { rows } = await pool.query(
    `INSERT INTO cms_social_settings (id, facebook_page_url, youtube_channel_url, updated_at)
     VALUES (1, $1, $2, now())
     ON CONFLICT (id) DO UPDATE SET
       facebook_page_url = EXCLUDED.facebook_page_url,
       youtube_channel_url = EXCLUDED.youtube_channel_url,
       updated_at = now()
     RETURNING facebook_page_url AS "facebookPageUrl",
               youtube_channel_url AS "youtubeChannelUrl"`,
    [facebookPageUrl, youtubeChannelUrl],
  );
  return context.json(rows[0]);
});

export default app;
