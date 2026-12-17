import React, { useEffect, useState } from 'react';
import { PageHero } from '../components/PageHero';
import { SOCIAL_FEEDS } from '../data/socialFeeds';
import { fetchCmsPosts, fetchCmsSocialSettings } from '../lib/cmsApi';
import type { CmsPost, CmsSocialSettings } from '../types/cms';

const getYouTubeEmbedUrl = (source: string) => {
  const value = source.trim();
  const channelIdPattern = /^UC[\w-]{22}$/;

  try {
    const url = new URL(value);
    const playlistId = url.searchParams.get('list');
    if (playlistId) {
      return `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(playlistId)}`;
    }

    const channelId = url.pathname.match(/^\/channel\/(UC[\w-]{22})/)?.[1];
    if (channelId) {
      const uploadsPlaylistId = `UU${channelId.slice(2)}`;
      return `https://www.youtube-nocookie.com/embed/videoseries?list=${uploadsPlaylistId}`;
    }

    const videoId = url.searchParams.get('v') ?? url.pathname.match(/^\/embed\/([\w-]+)/)?.[1];
    if (videoId) {
      return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`;
    }
  } catch {
    if (channelIdPattern.test(value)) {
      const uploadsPlaylistId = `UU${value.slice(2)}`;
      return `https://www.youtube-nocookie.com/embed/videoseries?list=${uploadsPlaylistId}`;
    }
    if (/^[\w-]+$/.test(value)) {
      return `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(value)}`;
    }
  }

  return null;
};

const getFacebookEmbedUrl = (pageUrl: string) => {
  const params = new URLSearchParams({
    href: pageUrl,
    tabs: 'timeline',
    width: '500',
    height: '720',
    adapt_container_width: 'true',
  });
  return `https://www.facebook.com/plugins/page.php?${params.toString()}`;
};

export const BlogsPage: React.FC = () => {
  const [posts, setPosts] = useState<CmsPost[]>([]);
  const [socialSettings, setSocialSettings] = useState<CmsSocialSettings | null>(null);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([fetchCmsPosts('article'), fetchCmsSocialSettings()])
      .then(([loadedPosts, loadedSocialSettings]) => {
        if (!active) return;
        setPosts(loadedPosts);
        setSocialSettings(loadedSocialSettings);
      })
      .catch((error: unknown) => {
        if (active) {
          setLoadError(error instanceof Error ? error.message : 'Blog updates could not be loaded.');
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const youtubeSource = socialSettings
    ? socialSettings.youtubeChannelUrl
    : SOCIAL_FEEDS.youtubeSource;
  const youtubeEmbedUrl = youtubeSource
    ? getYouTubeEmbedUrl(youtubeSource)
    : null;
  const youtubeChannelUrl = socialSettings?.youtubeChannelUrl.trim() ?? '';
  const facebookPageUrl = (
    socialSettings ? socialSettings.facebookPageUrl : SOCIAL_FEEDS.facebookPageUrl
  ).trim();
  const hasFeeds = youtubeEmbedUrl || facebookPageUrl || youtubeChannelUrl;

  return (
    <div className="bg-white">
      <PageHero>
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-[#856314] uppercase">
            NEWS &amp; VIDEO UPDATES
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#1B241E] mt-2 text-balance">
            News &amp; Updates
          </h1>
          <p className="text-zinc-600 mt-4">
            Videos and updates from our social channels.
          </p>
        </div>
      </PageHero>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        {loadError && (
          <p role="status" className="mb-6 border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            The latest CMS updates could not be loaded: {loadError}
          </p>
        )}
        {posts.length > 0 && (
          <div className="mb-12">
            <h2 className="font-display text-2xl font-bold text-[#1B241E] mb-5">Latest updates</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {posts.map((post) => {
                const postUrl = new URL(`/news/${encodeURIComponent(post.slug)}`, window.location.origin).toString();
                const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`;
                return (
                  <article key={post.id} className="border border-zinc-200 bg-white p-5">
                    {post.mediaUrl && post.mediaType === 'image' && (
                      <img src={post.mediaUrl} alt="" loading="lazy" decoding="async" className="w-full aspect-[16/9] object-cover mb-4 bg-zinc-100" />
                    )}
                    {post.mediaUrl && post.mediaType === 'video' && (
                      <video src={post.mediaUrl} controls preload="metadata" className="w-full aspect-video mb-4 bg-black" />
                    )}
                    <p className="text-xs font-bold uppercase tracking-wide text-[#856314]">
                      {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : 'TLG update'}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#1B241E] mt-2">{post.title}</h3>
                    {post.summary && <p className="text-sm leading-6 text-zinc-600 mt-2">{post.summary}</p>}
                    <div className="mt-4 flex flex-wrap gap-4">
                      <a href={`/news/${encodeURIComponent(post.slug)}`} className="text-sm font-semibold text-[#0D4423] hover:underline">
                        Read update
                      </a>
                      {post.youtubeUrl && (
                        <a href={post.youtubeUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-[#0D4423] hover:underline">
                          Watch on YouTube
                        </a>
                      )}
                      <a href={shareUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-[#0D4423] hover:underline">
                        Share on Facebook
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {youtubeChannelUrl && (
          <a href={youtubeChannelUrl} target="_blank" rel="noreferrer" className="inline-flex items-center text-sm font-semibold text-[#0D4423] hover:underline mb-6">
            Visit our YouTube channel
          </a>
        )}

        {hasFeeds ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {youtubeEmbedUrl && (
              <article>
                <h2 className="font-display text-xl font-bold text-[#1B241E] mb-4">YouTube</h2>
                <div className="aspect-video overflow-hidden bg-zinc-100">
                  <iframe
                    src={youtubeEmbedUrl}
                    title="TLG YouTube videos"
                    className="w-full h-full"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </article>
            )}

            {!youtubeEmbedUrl && youtubeChannelUrl && (
              <article>
                <h2 className="font-display text-xl font-bold text-[#1B241E] mb-4">YouTube</h2>
                <a
                  href={youtubeChannelUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex aspect-video items-center justify-center bg-zinc-100 p-6 text-center font-semibold text-[#0D4423] hover:underline"
                >
                  Visit the TLG YouTube channel
                </a>
              </article>
            )}

            {facebookPageUrl && (
              <article>
                <h2 className="font-display text-xl font-bold text-[#1B241E] mb-4">Facebook</h2>
                <iframe
                  src={getFacebookEmbedUrl(facebookPageUrl)}
                  title="TLG Facebook updates"
                  className="w-full min-h-[720px] border-0"
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                />
              </article>
            )}
          </div>
        ) : (
          <div className="border border-zinc-200 bg-[#F6F8F6] px-6 py-12 text-center">
            <h2 className="font-display text-xl font-bold text-[#1B241E]">
              Video updates coming soon
            </h2>
            <p className="text-sm text-zinc-600 mt-2">
              YouTube and Facebook feeds will appear here once connected.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
