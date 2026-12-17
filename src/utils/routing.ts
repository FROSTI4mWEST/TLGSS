export type ServiceSlug =
  | 'mine-perimeter'
  | 'bullion-escort'
  | 'command-surveillance'
  | 'access-control';

export type AppRoute =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'services'; slug?: ServiceSlug }
  | { page: 'events' }
  | { page: 'blogs' }
  | { page: 'gallery' }
  | { page: 'admin' }
  | { page: 'faqs' }
  | { page: 'contact'; service?: ServiceSlug }
  | { page: 'news'; slug: string }
  | { page: 'privacy' }
  | { page: 'terms' }
  | { page: 'not-found'; path: string };

const VALID_SERVICE_SLUGS: ReadonlySet<string> = new Set([
  'mine-perimeter',
  'bullion-escort',
  'command-surveillance',
  'access-control',
]);

export function isServiceSlug(value: string | undefined | null): value is ServiceSlug {
  return Boolean(value && VALID_SERVICE_SLUGS.has(value));
}

export function normalizePath(pathname: string): string {
  const trimmed = pathname.trim();
  if (!trimmed || trimmed === '/') {
    return '/';
  }
  const withoutTrailing = trimmed.replace(/\/+$/, '');
  return withoutTrailing.startsWith('/') ? withoutTrailing : `/${withoutTrailing}`;
}

export function parseRoute(pathname: string, search = ''): AppRoute {
  const cleanPath = normalizePath(pathname);
  const lower = cleanPath.toLowerCase();

  if (lower === '/' || lower === '/home') {
    return { page: 'home' };
  }
  if (lower === '/about') {
    return { page: 'about' };
  }
  if (lower === '/events') {
    return { page: 'events' };
  }
  if (lower === '/blogs') {
    return { page: 'blogs' };
  }
  if (lower === '/news') {
    return { page: 'blogs' };
  }
  if (lower === '/services') {
    return { page: 'services' };
  }
  if (lower.startsWith('/services/')) {
    const slug = lower.slice('/services/'.length);
    if (isServiceSlug(slug)) {
      return { page: 'services', slug };
    }
    return { page: 'not-found', path: cleanPath };
  }
  if (lower === '/gallery') {
    return { page: 'gallery' };
  }
  if (lower === '/admin') {
    return { page: 'admin' };
  }
  if (lower === '/faqs') {
    return { page: 'faqs' };
  }
  if (lower === '/contact') {
    const params = new URLSearchParams(search);
    const serviceParam = params.get('service')?.toLowerCase();
    return {
      page: 'contact',
      service: isServiceSlug(serviceParam) ? serviceParam : undefined,
    };
  }
  if (lower.startsWith('/news/')) {
    const slug = lower.slice('/news/'.length);
    if (slug && !slug.includes('/')) {
      return { page: 'news', slug };
    }
    return { page: 'not-found', path: cleanPath };
  }
  if (lower === '/privacy') {
    return { page: 'privacy' };
  }
  if (lower === '/terms') {
    return { page: 'terms' };
  }

  return { page: 'not-found', path: cleanPath };
}

export function buildPath(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'about':
      return '/about';
    case 'events':
      return '/events';
    case 'blogs':
      return '/news';
    case 'services':
      return route.slug ? `/services/${route.slug}` : '/services';
    case 'gallery':
      return '/gallery';
    case 'admin':
      return '/admin';
    case 'faqs':
      return '/faqs';
    case 'contact':
      return route.service ? `/contact?service=${route.service}` : '/contact';
    case 'news':
      return `/news/${route.slug}`;
    case 'privacy':
      return '/privacy';
    case 'terms':
      return '/terms';
    case 'not-found':
      return route.path || '/404';
  }
}
