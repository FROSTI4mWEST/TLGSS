import type {
  CmsContentType,
  CmsMediaUpload,
  CmsPost,
  CmsPostInput,
  CmsSocialSettings,
} from '../types/cms';

const apiBaseUrl = import.meta.env.VITE_CMS_API_URL?.replace(/\/+$/, '');

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  if (!apiBaseUrl) throw new Error('The CMS API URL is not configured.');

  const response = await fetch(`${apiBaseUrl}${path}`, init);
  const result = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      typeof result === 'object' && result !== null && 'error' in result && typeof result.error === 'string'
        ? result.error
        : 'The CMS request failed. Please try again.';
    throw new Error(message);
  }
  return result as T;
}

export async function fetchCmsPosts(postType: CmsContentType) {
  return requestJson<CmsPost[]>(`/api/posts?type=${encodeURIComponent(postType)}`);
}

export async function fetchCmsPost(slug: string) {
  return requestJson<CmsPost>(`/api/posts/${encodeURIComponent(slug)}`);
}

export async function fetchCmsSocialSettings() {
  return requestJson<CmsSocialSettings>('/api/settings/social');
}

async function getAdminToken() {
  const { authClient } = await import('./neonAuth');
  if (!authClient) throw new Error('The CMS authentication URL is not configured.');
  const { data, error } = await authClient.token();
  if (error) throw new Error(error.message);
  const token = data?.token;
  if (!token) throw new Error('Sign in to manage CMS content.');
  return token;
}

async function adminRequest<T>(path: string, init: RequestInit = {}) {
  if (!apiBaseUrl) throw new Error('The CMS API URL is not configured.');
  const token = await getAdminToken();
  const headers = new Headers(init.headers);
  headers.set('Authorization', `Bearer ${token}`);
  if (init.body && !(init.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }
  return requestJson<T>(path, { ...init, headers });
}

export async function fetchAdminPosts() {
  return adminRequest<CmsPost[]>('/api/admin/posts');
}

export async function saveAdminPost(id: string | null, post: CmsPostInput) {
  return adminRequest<CmsPost>(id ? `/api/admin/posts/${encodeURIComponent(id)}` : '/api/admin/posts', {
    method: id ? 'PUT' : 'POST',
    body: JSON.stringify(post),
  });
}

export async function deleteAdminPost(id: string) {
  if (!apiBaseUrl) throw new Error('The CMS API URL is not configured.');
  const token = await getAdminToken();
  const response = await fetch(`${apiBaseUrl}/api/admin/posts/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    const result = await response.json().catch(() => null);
    throw new Error(
      typeof result === 'object' && result !== null && 'error' in result && typeof result.error === 'string'
        ? result.error
        : 'The post could not be deleted.',
    );
  }
}

export async function uploadAdminMedia(file: File) {
  const form = new FormData();
  form.set('file', file);
  return adminRequest<CmsMediaUpload>('/api/admin/media', {
    method: 'POST',
    body: form,
  });
}

export async function saveAdminSocialSettings(settings: CmsSocialSettings) {
  return adminRequest<CmsSocialSettings>('/api/admin/settings/social', {
    method: 'PUT',
    body: JSON.stringify(settings),
  });
}
