import React, { useEffect, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { fetchCmsPosts } from '../lib/cmsApi';
import type { CmsPost } from '../types/cms';

export const EventsPage: React.FC = () => {
  const [events, setEvents] = useState<CmsPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;
    fetchCmsPosts('event')
      .then((loadedEvents) => {
        if (active) setEvents(loadedEvents);
      })
      .catch((error: unknown) => {
        if (active) setLoadError(error instanceof Error ? error.message : 'Events could not be loaded.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
  <div className="bg-white">
    <PageHero>
      <div>
        <p className="text-xs font-bold tracking-[0.2em] text-[#856314] uppercase">
          EVENTS
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#1B241E] mt-2 text-balance">
          Events &amp; Community Updates
        </h1>
        <p className="text-zinc-600 mt-4">
          Updates on TLG events and community activities.
        </p>
      </div>
    </PageHero>

    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
      {loadError && <p role="status" className="mb-6 border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">Events could not be loaded: {loadError}</p>}
      {loading ? (
        <p className="py-8 text-center text-sm text-zinc-600">Loading events…</p>
      ) : events.length ? (
        <div className="space-y-5">
          {events.map((event) => (
            <article key={event.id} className="grid gap-5 border border-zinc-200 bg-white p-5 sm:grid-cols-[200px_1fr]">
              {event.mediaUrl ? (
                event.mediaType === 'video' ? (
                  <video src={event.mediaUrl} controls preload="metadata" className="aspect-[4/3] w-full bg-black object-cover" />
                ) : (
                  <img src={event.mediaUrl} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full bg-zinc-100 object-cover" />
                )
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center bg-[#F6F8F6]">
                  <CalendarDays className="w-8 h-8 text-[#0D4423]" aria-hidden="true" />
                </div>
              )}
              <div className="self-center">
                <p className="text-xs font-bold uppercase tracking-wide text-[#856314]">
                  {event.eventStart ? new Date(event.eventStart).toLocaleString() : 'Event'}
                  {event.eventEnd ? ` – ${new Date(event.eventEnd).toLocaleString()}` : ''}
                </p>
                <h2 className="font-display text-2xl font-bold text-[#1B241E] mt-2">{event.title}</h2>
                {event.location && <p className="text-sm font-semibold text-zinc-700 mt-2">{event.location}</p>}
                {event.summary && <p className="text-sm leading-6 text-zinc-600 mt-3">{event.summary}</p>}
                {event.body && <p className="text-sm leading-6 text-zinc-600 mt-2 whitespace-pre-line">{event.body}</p>}
                {event.youtubeUrl && <a href={event.youtubeUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-[#0D4423] hover:underline">Watch event video on YouTube</a>}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="border border-zinc-200 bg-[#F6F8F6] px-6 py-12 text-center">
          <CalendarDays className="w-8 h-8 text-[#0D4423] mx-auto mb-3" aria-hidden="true" />
          <h2 className="font-display text-xl font-bold text-[#1B241E]">No events posted yet</h2>
          <p className="text-sm text-zinc-600 mt-2">Check back for upcoming events.</p>
        </div>
      )}
    </section>
  </div>
  );
};
