import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { parseRoute, type AppRoute } from './utils/routing';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { EventsPage } from './pages/EventsPage';
import { BlogsPage } from './pages/BlogsPage';
import { GalleryPage } from './pages/GalleryPage';
import { FaqsPage } from './pages/FaqsPage';
import { ContactPage } from './pages/ContactPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';

const AdminPage = lazy(() => import('./pages/AdminPage').then((module) => ({ default: module.AdminPage })));

function getPageTitle(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return 'TLG Security Service | Guarding, Mobile Patrols & Surveillance';
    case 'about':
      return 'About Us | TLG Security Service';
    case 'events':
      return 'Events | TLG Security Service';
    case 'blogs':
      return 'News | TLG Security Service';
    case 'services':
      return 'Security Services | TLG Security Service';
    case 'gallery':
      return 'Operations Gallery | TLG Security Service';
    case 'admin':
      return 'Content Manager | TLG Security Service';
    case 'faqs':
      return 'FAQs | TLG Security Service';
    case 'contact':
      return 'Dispatch & Site Audit | TLG Security Service';
    case 'news':
      return 'Operations Briefing | TLG Security Service';
    case 'privacy':
      return 'Privacy Policy | TLG Security Service';
    case 'terms':
      return 'Terms of Service | TLG Security Service';
    case 'not-found':
      return '404 Sector Not Found | TLG Security Service';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRoute(window.location.pathname, window.location.search),
  );

  const navigate = useCallback((targetPath: string) => {
    const url = new URL(targetPath, window.location.origin);
    window.history.pushState({}, '', `${url.pathname}${url.search}`);
    setRoute(parseRoute(url.pathname, url.search));
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname, window.location.search));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = getPageTitle(route);
  }, [route]);

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'services':
        return <ServicesPage selectedSlug={route.slug} onNavigate={navigate} />;
      case 'events':
        return <EventsPage />;
      case 'blogs':
        return <BlogsPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'admin':
        return (
          <Suspense fallback={<div className="max-w-6xl mx-auto px-4 py-16 text-zinc-600">Loading content manager…</div>}>
            <AdminPage />
          </Suspense>
        );
      case 'faqs':
        return <FaqsPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage initialService={route.service} />;
      case 'news':
        return <NewsDetailPage slug={route.slug} onNavigate={navigate} />;
      case 'privacy':
        return <LegalPage mode="privacy" />;
      case 'terms':
        return <LegalPage mode="terms" />;
      case 'not-found':
        return <NotFoundPage missingPath={route.path} onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1B241E]">
      {route.page !== 'admin' && <Header currentRoute={route} onNavigate={navigate} />}
      <main className="flex-1">{renderPage()}</main>
      {route.page !== 'admin' && <Footer onNavigate={navigate} />}
    </div>
  );
}
