import React, { useEffect, useState } from 'react';
import { ArrowUpRight, FilePlus2, ImagePlus, LogOut, Save, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  deleteAdminPost,
  fetchAdminPosts,
  fetchCmsSocialSettings,
  saveAdminPost,
  saveAdminSocialSettings,
  uploadAdminMedia,
} from '../lib/cmsApi';
import { authClient } from '../lib/neonAuth';
import type { CmsContentType, CmsPost, CmsPostInput, CmsSocialSettings, CmsStatus } from '../types/cms';

const EMPTY_SOCIAL_SETTINGS: CmsSocialSettings = {
  facebookPageUrl: '',
  youtubeChannelUrl: '',
};

const createEmptyPost = (postType: CmsContentType = 'article'): CmsPostInput => ({
  postType,
  status: 'draft',
  title: '',
  slug: '',
  summary: '',
  body: '',
  mediaKey: null,
  youtubeUrl: '',
  eventStart: '',
  eventEnd: '',
  location: '',
});

const inputClassName =
  'w-full border border-zinc-300 bg-white px-3 py-2.5 text-sm text-[#1B241E] outline-none focus:border-[#0D4423] focus:ring-2 focus:ring-[#0D4423]/15';
const labelClassName = 'block text-sm font-semibold text-[#1B241E] mb-1.5';
const isCmsContentType = (value: string): value is CmsContentType =>
  value === 'article' || value === 'event' || value === 'gallery';
const isCmsStatus = (value: string): value is CmsStatus => value === 'draft' || value === 'published';

function toLocalDateTime(value: string | null) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong. Please try again.';
}

export const AdminPage: React.FC = () => {
  const [user, setUser] = useState<{ id: string; email: string; name: string } | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authMode, setAuthMode] = useState<'sign-in' | 'sign-up' | 'verify'>('sign-in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authNotice, setAuthNotice] = useState('');
  const [posts, setPosts] = useState<CmsPost[]>([]);
  const [postsLoading, setPostsLoading] = useState(false);
  const [dashboardError, setDashboardError] = useState('');
  const [editorError, setEditorError] = useState('');
  const [editorNotice, setEditorNotice] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CmsPostInput>(createEmptyPost());
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [currentMediaUrl, setCurrentMediaUrl] = useState<string | null>(null);
  const [savingPost, setSavingPost] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [socialSettings, setSocialSettings] = useState<CmsSocialSettings>(EMPTY_SOCIAL_SETTINGS);
  const [savingSocialSettings, setSavingSocialSettings] = useState(false);

  useEffect(() => {
    let active = true;
    const restoreSession = async () => {
      if (!authClient) {
        setAuthError('CMS authentication is not configured yet.');
        setAuthLoading(false);
        return;
      }

      try {
        const { data, error } = await authClient.getSession();
        if (error) throw new Error(error.message);
        if (active) setUser(data?.user ?? null);
      } catch (error) {
        if (active) setAuthError(getErrorMessage(error));
      } finally {
        if (active) setAuthLoading(false);
      }
    };

    void restoreSession();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!user) return;
    let active = true;
    const loadDashboard = async () => {
      setPostsLoading(true);
      setDashboardError('');
      try {
        const [loadedPosts, loadedSocialSettings] = await Promise.all([
          fetchAdminPosts(),
          fetchCmsSocialSettings(),
        ]);
        if (active) {
          setPosts(loadedPosts);
          setSocialSettings(loadedSocialSettings);
        }
      } catch (error) {
        if (active) setDashboardError(getErrorMessage(error));
      } finally {
        if (active) setPostsLoading(false);
      }
    };

    void loadDashboard();
    return () => {
      active = false;
    };
  }, [user]);

  const updateForm = <K extends keyof CmsPostInput>(key: K, value: CmsPostInput[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleAuthSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!authClient) {
      setAuthError('CMS authentication is not configured yet.');
      return;
    }

    setAuthBusy(true);
    setAuthError('');
    setAuthNotice('');
    try {
      if (authMode === 'sign-up') {
        const { data, error } = await authClient.signUp.email({
          email: email.trim(),
          password,
          name: email.trim().split('@')[0] || 'TLG Editor',
        });
        if (error) throw new Error(error.message);
        if (data?.user && !data.user.emailVerified) {
          setAuthMode('verify');
          setAuthNotice('A verification code has been sent to your email.');
        } else if (data?.user) {
          setUser(data.user);
        }
      } else {
        const { data, error } = await authClient.signIn.email({ email: email.trim(), password });
        if (error) throw new Error(error.message);
        if (data?.user) setUser(data.user);
      }
    } catch (error) {
      setAuthError(getErrorMessage(error));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleVerifyEmail = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!authClient) return;
    setAuthBusy(true);
    setAuthError('');
    setAuthNotice('');
    try {
      const { data, error } = await authClient.emailOtp.verifyEmail({
        email: email.trim(),
        otp: verificationCode.trim(),
      });
      if (error) throw new Error(error.message);
      if (data?.user) {
        setUser(data.user);
      } else {
        setAuthMode('sign-in');
        setPassword('');
        setVerificationCode('');
        setAuthNotice('Email verified. Sign in to open the CMS.');
      }
    } catch (error) {
      setAuthError(getErrorMessage(error));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleResendVerificationCode = async () => {
    if (!authClient) return;
    setAuthBusy(true);
    setAuthError('');
    setAuthNotice('');
    try {
      const { error } = await authClient.emailOtp.sendVerificationOtp({
        email: email.trim(),
        type: 'email-verification',
      });
      if (error) throw new Error(error.message);
      setAuthNotice('A new verification code has been sent.');
    } catch (error) {
      setAuthError(getErrorMessage(error));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    if (!authClient) return;
    try {
      const { error } = await authClient.signOut();
      if (error) throw new Error(error.message);
      setUser(null);
      setPosts([]);
      setAuthError('');
      setDashboardError('');
    } catch (error) {
      setAuthError(getErrorMessage(error));
    }
  };

  const handleSavePost = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavingPost(true);
    setEditorError('');
    setEditorNotice('');
    try {
      let mediaKey = form.mediaKey;
      if (mediaFile) {
        const uploaded = await uploadAdminMedia(mediaFile);
        mediaKey = uploaded.key;
      }
      const saved = await saveAdminPost(editingId, { ...form, mediaKey });
      setPosts((current) => [saved, ...current.filter((post) => post.id !== saved.id)]);
      setForm(createEmptyPost(form.postType));
      setEditingId(null);
      setMediaFile(null);
      setCurrentMediaUrl(null);
      setEditorNotice(saved.status === 'published' ? 'Post published.' : 'Draft saved.');
    } catch (error) {
      setEditorError(getErrorMessage(error));
    } finally {
      setSavingPost(false);
    }
  };

  const handleEditPost = (post: CmsPost) => {
    setEditingId(post.id);
    setForm({
      postType: post.postType,
      status: post.status,
      title: post.title,
      slug: post.slug,
      summary: post.summary,
      body: post.body,
      mediaKey: post.mediaKey,
      youtubeUrl: post.youtubeUrl ?? '',
      eventStart: toLocalDateTime(post.eventStart),
      eventEnd: toLocalDateTime(post.eventEnd),
      location: post.location,
    });
    setCurrentMediaUrl(post.mediaUrl);
    setMediaFile(null);
    setEditorError('');
    setEditorNotice('');
  };

  const handleDeletePost = async (id: string) => {
    setDeletingId(id);
    setDashboardError('');
    try {
      await deleteAdminPost(id);
      setPosts((current) => current.filter((post) => post.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setForm(createEmptyPost());
        setCurrentMediaUrl(null);
      }
    } catch (error) {
      setDashboardError(getErrorMessage(error));
    } finally {
      setDeletingId(null);
    }
  };

  const handleSaveSocialSettings = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavingSocialSettings(true);
    setDashboardError('');
    try {
      setSocialSettings(await saveAdminSocialSettings(socialSettings));
    } catch (error) {
      setDashboardError(getErrorMessage(error));
    } finally {
      setSavingSocialSettings(false);
    }
  };

  if (authLoading) {
    return <div className="max-w-6xl mx-auto px-4 py-16 text-zinc-600">Checking admin session…</div>;
  }

  if (!user) {
    return (
      <section className="min-h-[70vh] bg-[#F6F8F6] px-4 py-14 sm:py-20">
        <div className="max-w-md mx-auto border border-zinc-200 bg-white p-6 sm:p-8 shadow-sm">
          <p className="text-xs font-bold tracking-[0.2em] text-[#856314] uppercase">TLG SECURITY</p>
          <h1 className="font-display text-3xl font-bold text-[#1B241E] mt-2">Content manager</h1>
          <p className="text-sm leading-6 text-zinc-600 mt-2">
            Sign in with the authorized administrator account to manage website posts and media.
          </p>

          {authMode === 'verify' ? (
            <form onSubmit={handleVerifyEmail} className="mt-6 space-y-4">
              <p className="text-sm text-zinc-700">Enter the verification code sent to {email}.</p>
              <label className={labelClassName} htmlFor="verification-code">Email code</label>
              <input
                id="verification-code"
                autoComplete="one-time-code"
                className={inputClassName}
                value={verificationCode}
                onChange={(event) => setVerificationCode(event.target.value)}
                required
              />
              <Button type="submit" disabled={authBusy} className="w-full bg-[#0D4423] text-white hover:bg-[#082F18]">
                {authBusy ? 'Verifying…' : 'Verify email'}
              </Button>
              <button type="button" disabled={authBusy} onClick={() => void handleResendVerificationCode()} className="w-full text-sm font-semibold text-[#0D4423] hover:underline disabled:opacity-50">
                Resend verification code
              </button>
            </form>
          ) : (
            <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
              <div>
                <label className={labelClassName} htmlFor="admin-email">Email address</label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  className={inputClassName}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>
              <div>
                <label className={labelClassName} htmlFor="admin-password">Password</label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete={authMode === 'sign-up' ? 'new-password' : 'current-password'}
                  minLength={8}
                  className={inputClassName}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
              </div>
              <Button type="submit" disabled={authBusy} className="w-full bg-[#0D4423] text-white hover:bg-[#082F18]">
                {authBusy ? 'Please wait…' : authMode === 'sign-up' ? 'Create account' : 'Sign in'}
              </Button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === 'sign-up' ? 'sign-in' : 'sign-up');
                  setAuthError('');
                  setAuthNotice('');
                }}
                className="w-full text-sm font-semibold text-[#0D4423] hover:underline"
              >
                {authMode === 'sign-up' ? 'Already have an account? Sign in' : 'First time? Create the admin account'}
              </button>
            </form>
          )}

          {authError && <p role="alert" className="mt-4 text-sm text-red-700">{authError}</p>}
          {authNotice && <p role="status" className="mt-4 text-sm text-[#0D4423]">{authNotice}</p>}
        </div>
      </section>
    );
  }

  return (
    <div className="bg-[#F6F8F6] min-h-screen">
      <header className="bg-[#0D4423] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/70">TLG Security Service</p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">Content manager</h1>
          </div>
          <Button type="button" variant="outline" onClick={handleSignOut} className="bg-transparent border-white/40 text-white hover:bg-white/10 hover:text-white">
            <LogOut className="h-4 w-4 mr-2" aria-hidden="true" />
            Sign out
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-sm text-zinc-600">Signed in as {user.email}</p>
            <p className="text-sm text-zinc-500 mt-1">Drafts stay private. Published content appears on the public site.</p>
          </div>
          <a href="/" className="inline-flex items-center gap-1 text-sm font-semibold text-[#0D4423] hover:underline">
            View website <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {dashboardError && <p role="alert" className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{dashboardError}</p>}

        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
          <section className="border border-zinc-200 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="font-display text-xl font-bold text-[#1B241E]">Posts</h2>
                <p className="text-sm text-zinc-500 mt-1">Articles, events, and gallery media</p>
              </div>
              <Button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(createEmptyPost());
                  setMediaFile(null);
                  setCurrentMediaUrl(null);
                  setEditorNotice('');
                  setEditorError('');
                }}
                className="bg-[#0D4423] text-white hover:bg-[#082F18]"
              >
                <FilePlus2 className="h-4 w-4 mr-2" aria-hidden="true" />
                New post
              </Button>
            </div>

            {postsLoading ? (
              <p className="text-sm text-zinc-600">Loading content…</p>
            ) : posts.length ? (
              <ul className="divide-y divide-zinc-200 border-y border-zinc-200">
                {posts.map((post) => (
                  <li key={post.id} className="py-4 flex items-start justify-between gap-3">
                    <button type="button" onClick={() => handleEditPost(post)} className="text-left min-w-0 flex-1">
                      <span className="block font-semibold text-[#1B241E] truncate">{post.title}</span>
                      <span className="block text-xs text-zinc-500 mt-1">
                        {post.postType} · {post.status} · {post.updatedAt ? new Date(post.updatedAt).toLocaleDateString() : ''}
                      </span>
                    </button>
                    {deletingId === post.id ? (
                      <span className="text-xs text-zinc-500">Deleting…</span>
                    ) : (
                      <button
                        type="button"
                        aria-label={`Delete ${post.title}`}
                        onClick={() => {
                          if (window.confirm(`Delete “${post.title}”?`)) void handleDeletePost(post.id);
                        }}
                        className="p-2 text-zinc-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="border-y border-zinc-200 py-6 text-sm text-zinc-600">No content yet. Create a draft or publish your first post.</p>
            )}
          </section>

          <section className="border border-zinc-200 bg-white p-5 sm:p-6">
            <h2 className="font-display text-xl font-bold text-[#1B241E]">
              {editingId ? 'Edit post' : 'Create a post'}
            </h2>
            <form onSubmit={handleSavePost} className="mt-5 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClassName} htmlFor="post-type">Content type</label>
                  <select
                    id="post-type"
                    className={inputClassName}
                    value={form.postType}
                    onChange={(event) => {
                      if (isCmsContentType(event.target.value)) updateForm('postType', event.target.value);
                    }}
                  >
                    <option value="article">Blog / news post</option>
                    <option value="event">Event</option>
                    <option value="gallery">Gallery item</option>
                  </select>
                </div>
                <div>
                  <label className={labelClassName} htmlFor="post-status">Status</label>
                  <select
                    id="post-status"
                    className={inputClassName}
                    value={form.status}
                    onChange={(event) => {
                      if (isCmsStatus(event.target.value)) updateForm('status', event.target.value);
                    }}
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClassName} htmlFor="post-title">Title</label>
                <input id="post-title" className={inputClassName} value={form.title} onChange={(event) => updateForm('title', event.target.value)} required maxLength={180} />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClassName} htmlFor="post-slug">URL slug (optional)</label>
                  <input id="post-slug" className={inputClassName} value={form.slug} onChange={(event) => updateForm('slug', event.target.value)} placeholder="created-from-title" maxLength={120} />
                </div>
                <div>
                  <label className={labelClassName} htmlFor="post-summary">Short summary</label>
                  <input id="post-summary" className={inputClassName} value={form.summary} onChange={(event) => updateForm('summary', event.target.value)} maxLength={500} />
                </div>
              </div>

              {form.postType === 'event' && (
                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className={labelClassName} htmlFor="event-start">Start date and time</label>
                    <input id="event-start" type="datetime-local" className={inputClassName} value={form.eventStart} onChange={(event) => updateForm('eventStart', event.target.value)} />
                  </div>
                  <div>
                    <label className={labelClassName} htmlFor="event-end">End date and time</label>
                    <input id="event-end" type="datetime-local" className={inputClassName} value={form.eventEnd} onChange={(event) => updateForm('eventEnd', event.target.value)} />
                  </div>
                  <div>
                    <label className={labelClassName} htmlFor="event-location">Location</label>
                    <input id="event-location" className={inputClassName} value={form.location} onChange={(event) => updateForm('location', event.target.value)} maxLength={180} />
                  </div>
                </div>
              )}

              <div>
                <label className={labelClassName} htmlFor="post-body">Content</label>
                <textarea id="post-body" className={`${inputClassName} min-h-40 resize-y`} value={form.body} onChange={(event) => updateForm('body', event.target.value)} maxLength={50000} />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClassName} htmlFor="post-media">Photo or video (25 MB max)</label>
                  <label className="flex cursor-pointer items-center gap-2 border border-dashed border-zinc-300 bg-zinc-50 px-3 py-3 text-sm text-zinc-700 hover:border-[#0D4423]">
                    <ImagePlus className="h-4 w-4 text-[#0D4423]" aria-hidden="true" />
                    <span>{mediaFile?.name ?? (currentMediaUrl ? 'Replace current media' : 'Choose a media file')}</span>
                    <input
                      id="post-media"
                      type="file"
                      accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
                      className="sr-only"
                      onChange={(event) => setMediaFile(event.target.files?.[0] ?? null)}
                    />
                  </label>
                  {currentMediaUrl && !mediaFile && (
                    <a href={currentMediaUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs font-semibold text-[#0D4423] hover:underline">
                      View current media
                    </a>
                  )}
                  {form.mediaKey && (
                    <button type="button" onClick={() => { updateForm('mediaKey', null); setCurrentMediaUrl(null); setMediaFile(null); }} className="block mt-2 text-xs text-red-700 hover:underline">
                      Remove media from this post
                    </button>
                  )}
                </div>
                <div>
                  <label className={labelClassName} htmlFor="youtube-url">YouTube video URL (optional)</label>
                  <input id="youtube-url" type="url" className={inputClassName} value={form.youtubeUrl} onChange={(event) => updateForm('youtubeUrl', event.target.value)} placeholder="https://youtube.com/watch?v=…" />
                  <p className="text-xs text-zinc-500 mt-1.5">YouTube links appear as video links; the CMS does not upload or publish to YouTube.</p>
                </div>
              </div>

              {editorError && <p role="alert" className="text-sm text-red-700">{editorError}</p>}
              {editorNotice && <p role="status" className="text-sm text-[#0D4423]">{editorNotice}</p>}
              <div className="flex flex-wrap justify-end gap-3 pt-2">
                <Button type="button" variant="outline" onClick={() => { setEditingId(null); setForm(createEmptyPost()); setMediaFile(null); setCurrentMediaUrl(null); }}>
                  Clear
                </Button>
                <Button type="submit" disabled={savingPost} className="bg-[#0D4423] text-white hover:bg-[#082F18]">
                  <Save className="h-4 w-4 mr-2" aria-hidden="true" />
                  {savingPost ? 'Saving…' : form.status === 'published' ? 'Publish' : 'Save draft'}
                </Button>
              </div>
            </form>
          </section>
        </div>

        <section className="border border-zinc-200 bg-white p-5 sm:p-6">
          <h2 className="font-display text-xl font-bold text-[#1B241E]">Social links</h2>
          <p className="text-sm text-zinc-600 mt-1">These links appear on the public News page. Posts include Facebook share links; YouTube videos remain hosted on YouTube.</p>
          <form onSubmit={handleSaveSocialSettings} className="mt-5 grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
            <div>
              <label className={labelClassName} htmlFor="facebook-page">Facebook page URL</label>
              <input id="facebook-page" type="url" className={inputClassName} value={socialSettings.facebookPageUrl} onChange={(event) => setSocialSettings((current) => ({ ...current, facebookPageUrl: event.target.value }))} placeholder="https://facebook.com/your-page" />
            </div>
            <div>
              <label className={labelClassName} htmlFor="youtube-channel">YouTube channel URL</label>
              <input id="youtube-channel" type="url" className={inputClassName} value={socialSettings.youtubeChannelUrl} onChange={(event) => setSocialSettings((current) => ({ ...current, youtubeChannelUrl: event.target.value }))} placeholder="https://youtube.com/@your-channel" />
            </div>
            <Button type="submit" disabled={savingSocialSettings} className="bg-[#0D4423] text-white hover:bg-[#082F18]">
              {savingSocialSettings ? 'Saving…' : 'Save links'}
            </Button>
          </form>
        </section>
      </main>
    </div>
  );
};
