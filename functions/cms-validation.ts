export const CMS_CONTENT_TYPES = ['article', 'event', 'gallery'] as const;
export const CMS_STATUSES = ['draft', 'published'] as const;

export type CmsContentType = (typeof CMS_CONTENT_TYPES)[number];
export type CmsStatus = (typeof CMS_STATUSES)[number];

export interface CmsPostInput {
  postType: CmsContentType;
  status: CmsStatus;
  title: string;
  slug: string;
  summary: string;
  body: string;
  mediaKey: string | null;
  youtubeUrl: string | null;
  eventStart: string | null;
  eventEnd: string | null;
  location: string;
}

type ValidationResult<T> = { value: T } | { error: string };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const toText = (value: unknown) => (typeof value === 'string' ? value.trim() : '');

export function slugify(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 120);
}

function parseDate(value: unknown, label: string): ValidationResult<string | null> {
  const text = toText(value);
  if (!text) return { value: null };
  const date = new Date(text);
  if (Number.isNaN(date.getTime())) return { error: `${label} must be a valid date and time.` };
  return { value: date.toISOString() };
}

function parseYoutubeUrl(value: unknown): ValidationResult<string | null> {
  const text = toText(value);
  if (!text) return { value: null };

  try {
    const url = new URL(text);
    const allowedHosts = new Set([
      'youtube.com',
      'www.youtube.com',
      'm.youtube.com',
      'youtube-nocookie.com',
      'www.youtube-nocookie.com',
      'youtu.be',
      'www.youtu.be',
    ]);
    if (url.protocol !== 'https:' || !allowedHosts.has(url.hostname.toLowerCase())) {
      return { error: 'YouTube links must use a supported YouTube URL.' };
    }
    return { value: url.toString() };
  } catch {
    return { error: 'Enter a valid YouTube URL.' };
  }
}

export function validateCmsPost(input: unknown): ValidationResult<CmsPostInput> {
  if (!isRecord(input)) return { error: 'Post data must be an object.' };

  const postType = input.postType;
  if (!CMS_CONTENT_TYPES.includes(postType as CmsContentType)) {
    return { error: 'Choose a supported content type.' };
  }

  const status = input.status;
  if (!CMS_STATUSES.includes(status as CmsStatus)) {
    return { error: 'Choose draft or published status.' };
  }

  const title = toText(input.title);
  if (!title || title.length > 180) return { error: 'Title is required and must be 180 characters or fewer.' };

  const slug = slugify(toText(input.slug) || title);
  if (!slug) return { error: 'Add a title that can be used to create a URL slug.' };

  const summary = toText(input.summary);
  if (summary.length > 500) return { error: 'Summary must be 500 characters or fewer.' };

  const body = toText(input.body);
  if (body.length > 50000) return { error: 'Body must be 50,000 characters or fewer.' };

  const mediaKey = toText(input.mediaKey) || null;
  if (mediaKey && !/^uploads\/[a-f0-9-]+\.(?:jpg|png|webp|mp4|webm)$/.test(mediaKey)) {
    return { error: 'The selected media reference is invalid.' };
  }

  const youtubeResult = parseYoutubeUrl(input.youtubeUrl);
  if ('error' in youtubeResult) return youtubeResult;

  const startResult = parseDate(input.eventStart, 'Event start');
  if ('error' in startResult) return startResult;

  const endResult = parseDate(input.eventEnd, 'Event end');
  if ('error' in endResult) return endResult;

  if (
    startResult.value &&
    endResult.value &&
    new Date(endResult.value).getTime() < new Date(startResult.value).getTime()
  ) {
    return { error: 'Event end must be after the event start.' };
  }

  if (status === 'published' && postType === 'article' && !body) {
    return { error: 'Add article content before publishing.' };
  }
  if (status === 'published' && postType === 'event' && !startResult.value) {
    return { error: 'Add an event start date before publishing.' };
  }
  if (status === 'published' && postType === 'gallery' && !mediaKey && !youtubeResult.value) {
    return { error: 'Add an image, video, or YouTube link before publishing a gallery item.' };
  }

  return {
    value: {
      postType: postType as CmsContentType,
      status: status as CmsStatus,
      title,
      slug,
      summary,
      body,
      mediaKey,
      youtubeUrl: youtubeResult.value,
      eventStart: startResult.value,
      eventEnd: endResult.value,
      location: toText(input.location).slice(0, 180),
    },
  };
}
