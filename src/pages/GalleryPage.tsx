import React, { useEffect, useState } from 'react';
import { GALLERY_ITEMS } from '../data/securityData';
import { ResilientImage } from '../components/ResilientImage';
import { PageHero } from '../components/PageHero';
import { Button } from '@/components/ui/button';
import { fetchCmsPosts } from '../lib/cmsApi';
import type { CmsPost } from '../types/cms';

export const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Perimeter & Patrol' | 'Command & Tech'>('All');
  const [cmsItems, setCmsItems] = useState<CmsPost[]>([]);
  const [cmsError, setCmsError] = useState('');

  useEffect(() => {
    let active = true;
    fetchCmsPosts('gallery')
      .then((loadedItems) => {
        if (active) setCmsItems(loadedItems);
      })
      .catch((error: unknown) => {
        if (active) setCmsError(error instanceof Error ? error.message : 'Gallery items could not be loaded.');
      });
    return () => {
      active = false;
    };
  }, []);

  const items = GALLERY_ITEMS.filter((item) =>
    filter === 'All' ? true : item.category === filter,
  );

  return (
    <div className="bg-white">
      <PageHero>
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#856314] uppercase">
            FIELD DEPLOYMENT GALLERY
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#1B241E] mt-2 text-balance">
            Active Field &amp; Command Units
          </h1>
          <p className="text-zinc-600 max-w-2xl mx-auto mt-4 text-base">
            Patrol units, armored transit escorts, digital visitor gatehouses, and
            24/7 Situation Room telemetry serving communities, businesses, and industry.
          </p>

          <div className="mt-8 flex justify-center">
            <div
              className="inline-flex flex-wrap justify-center items-center gap-1 p-1 bg-zinc-200/70 rounded-none border border-zinc-300"
              role="group"
              aria-label="Gallery filter"
            >
              {(['All', 'Perimeter & Patrol', 'Command & Tech'] as const).map((tab) => (
                <Button
                  key={tab}
                  type="button"
                  variant="ghost"
                  onClick={() => setFilter(tab)}
                  className={`h-10 px-4 py-2 text-xs sm:text-sm font-semibold rounded-none transition-colors whitespace-nowrap min-h-[40px] cursor-pointer ${
                    filter === tab
                      ? 'bg-[#0D4423] text-white'
                      : 'text-zinc-700 hover:text-[#0D4423]'
                  }`}
                >
                  {tab}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </PageHero>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        {cmsError && <p role="status" className="mb-6 border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">New gallery media could not be loaded: {cmsError}</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {items.map((item) => (
            <figure
              key={item.id}
              className="rounded-none overflow-hidden border border-zinc-200 bg-white shadow-xs flex flex-col"
            >
              <div className="aspect-[4/3] bg-zinc-100 overflow-hidden">
                <ResilientImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  fallbackTitle={item.title}
                />
              </div>
              <figcaption className="p-5 border-t-4 border-[#0D4423]">
                <p className="text-xs font-bold text-[#856314] uppercase">{item.category}</p>
                <h2 className="font-display font-bold text-lg text-[#1B241E] mt-1">
                  {item.title}
                </h2>
                <p className="text-sm text-zinc-600 mt-1.5 leading-relaxed">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        {cmsItems.length > 0 && (
          <div className="mt-14">
            <h2 className="font-display text-2xl font-bold text-[#1B241E] mb-6">Latest gallery uploads</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {cmsItems.map((item) => (
                <figure key={item.id} className="overflow-hidden border border-zinc-200 bg-white shadow-xs">
                  <div className="aspect-[4/3] bg-zinc-100 overflow-hidden">
                    {item.mediaUrl && item.mediaType === 'video' ? (
                      <video src={item.mediaUrl} controls preload="metadata" className="h-full w-full object-cover" />
                    ) : item.mediaUrl ? (
                      <img src={item.mediaUrl} alt={item.title} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                    ) : item.youtubeUrl ? (
                      <a href={item.youtubeUrl} target="_blank" rel="noreferrer" className="flex h-full items-center justify-center p-6 text-center font-semibold text-[#0D4423] hover:underline">
                        Watch on YouTube
                      </a>
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-zinc-500">Media unavailable</div>
                    )}
                  </div>
                  <figcaption className="border-t-4 border-[#0D4423] p-5">
                    <h3 className="font-display text-lg font-bold text-[#1B241E]">{item.title}</h3>
                    {item.summary && <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{item.summary}</p>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
