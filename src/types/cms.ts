export type CmsContentType = 'article' | 'event' | 'gallery';
export type CmsStatus = 'draft' | 'published';
export type CmsMediaType = 'image' | 'video' | null;

export interface CmsPost {
  id: string;
  postType: CmsContentType;
  status: CmsStatus;
  title: string;
  slug: string;
  summary: string;
  body: string;
  mediaKey: string | null;
  mediaUrl: string | null;
  mediaType: CmsMediaType;
  youtubeUrl: string | null;
  eventStart: string | null;
  eventEnd: string | null;
  location: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

export interface CmsPostInput {
  postType: CmsContentType;
  status: CmsStatus;
  title: string;
  slug: string;
  summary: string;
  body: string;
  mediaKey: string | null;
  youtubeUrl: string;
  eventStart: string;
  eventEnd: string;
  location: string;
}

export interface CmsSocialSettings {
  facebookPageUrl: string;
  youtubeChannelUrl: string;
}

export interface CmsMediaUpload {
  key: string;
  url: string;
  mediaType: Exclude<CmsMediaType, null>;
}
