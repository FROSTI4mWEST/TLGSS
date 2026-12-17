import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Share2 } from 'lucide-react';
import { BRIEFING_ARTICLES } from '../data/securityData';
import { ResilientImage } from '../components/ResilientImage';
import { NotFoundPage } from './NotFoundPage';
import { PageHero } from '../components/PageHero';
import { fetchCmsPost } from '../lib/cmsApi';
import type { CmsPost } from '../types/cms';

interface NewsDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const NewsDetailPage: React.FC<NewsDetailPageProps> = ({ slug, onNavigate }) => {
  const article = BRIEFING_ARTICLES.find((item) => item.slug === slug);
  const [cmsPost, setCmsPost] = useState<CmsPost | null>(null);
  const [cmsLoading, setCmsLoading] = useState(false);
  const [cmsError, setCmsError] = useState('');

  useEffect(() => {
    if (article) return;
    let active = true;
    setCmsPost(null);
    setCmsLoading(true);
    setCmsError('');
    fetchCmsPost(slug)
      .then((post) => {
        if (active) setCmsPost(post);
      })
      .catch((error: unknown) => {
        if (active) setCmsError(error instanceof Error ? error.message : 'This update could not be loaded.');
      })
      .finally(() => {
        if (active) setCmsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [article, slug]);

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  if (!article && cmsLoading) {
    return <div className="max-w-3xl mx-auto px-4 py-16 text-center text-zinc-600">Loading update…</div>;
  }

  if (!article && !cmsPost) {
    return (
      <>
        {cmsError && <p role="status" className="max-w-3xl mx-auto my-6 border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">The update could not be loaded: {cmsError}</p>}
        <NotFoundPage missingPath={`/news/${slug}`} onNavigate={onNavigate} />
      </>
    );
  }

  if (!article && cmsPost) {
    const shareUrl = new URL(`/news/${encodeURIComponent(cmsPost.slug)}`, window.location.origin).toString();
    const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    return (
      <article className="bg-white">
        <PageHero>
          <a href="/news" onClick={(event) => go(event, '/news')} className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-600 hover:text-[#0D4423]">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to updates
          </a>
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span className="font-bold uppercase text-[#856314]">TLG update</span>
            <span aria-hidden="true">·</span>
            <span>{cmsPost.publishedAt ? new Date(cmsPost.publishedAt).toLocaleDateString() : ''}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1B241E] mt-2 leading-tight text-balance">{cmsPost.title}</h1>
          {cmsPost.summary && <p className="mt-4 max-w-3xl leading-7 text-zinc-600">{cmsPost.summary}</p>}
        </PageHero>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          {cmsPost.mediaUrl && cmsPost.mediaType === 'video' && (
            <video src={cmsPost.mediaUrl} controls preload="metadata" className="my-8 aspect-video w-full bg-black" />
          )}
          {cmsPost.mediaUrl && cmsPost.mediaType === 'image' && (
            <img src={cmsPost.mediaUrl} alt={cmsPost.title} loading="lazy" decoding="async" className="my-8 aspect-video w-full bg-zinc-100 object-cover" />
          )}
          <div className="whitespace-pre-line text-base leading-relaxed text-zinc-700">{cmsPost.body}</div>
          {cmsPost.youtubeUrl && (
            <p className="mt-6">
              <a href={cmsPost.youtubeUrl} target="_blank" rel="noreferrer" className="font-semibold text-[#0D4423] hover:underline">Watch this update on YouTube</a>
            </p>
          )}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-8">
            <a href={facebookShareUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D4423] hover:underline">
              <Share2 className="h-4 w-4" aria-hidden="true" />
              Share on Facebook
            </a>
            <a href="/contact" onClick={(event) => go(event, '/contact')} className="inline-flex items-center gap-2 border-b-4 border-[#B58B2A] bg-[#0D4423] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#082F18]">
              Contact Operations <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    );
  }

  if (!article) {
    return <NotFoundPage missingPath={`/news/${slug}`} onNavigate={onNavigate} />;
  }

  return (
    <article className="bg-white">
      <PageHero>
        <a
          href="/"
          onClick={(e) => go(e, '/')}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-600 hover:text-[#0D4423] mb-6"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </a>

        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <span className="font-bold text-[#856314] uppercase">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.date}</span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1B241E] mt-2 leading-tight text-balance">
          {article.title}
        </h1>
      </PageHero>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="rounded-none overflow-hidden aspect-[16/9] bg-zinc-100 my-8 border border-zinc-200 shadow-xs">
          <ResilientImage
            src={article.image}
            alt={article.imageAlt}
            className="w-full h-full object-cover"
            fallbackTitle={article.title}
          />
        </div>

        <div className="space-y-5 text-zinc-700 text-base leading-relaxed">
          {article.paragraphs.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-zinc-600">
            Require operational clearance or site briefing details?
          </p>
          <a
            href="/contact"
            onClick={(e) => go(e, '/contact')}
            className="inline-flex items-center gap-2 rounded-none bg-[#0D4423] hover:bg-[#082F18] text-white text-sm font-semibold px-6 py-3 transition-colors border-b-4 border-[#B58B2A] min-h-[44px]"
          >
            <span>Contact Operations</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
};
