import assert from 'node:assert/strict';
import test from 'node:test';
import { slugify, validateCmsPost } from './cms-validation';

test('slugify normalizes titles into URL-safe slugs', () => {
  assert.equal(slugify('Accra Security Update!'), 'accra-security-update');
});

test('article requires body content before publishing', () => {
  const result = validateCmsPost({
    postType: 'article',
    status: 'published',
    title: 'Site update',
  });

  assert.deepEqual(result, { error: 'Add article content before publishing.' });
});

test('published events require a start time and gallery posts need media', () => {
  const event = validateCmsPost({
    postType: 'event',
    status: 'published',
    title: 'Community open day',
  });
  const gallery = validateCmsPost({
    postType: 'gallery',
    status: 'published',
    title: 'Field update',
  });

  assert.deepEqual(event, { error: 'Add an event start date before publishing.' });
  assert.deepEqual(gallery, {
    error: 'Add an image, video, or YouTube link before publishing a gallery item.',
  });
});

test('accepts a fully-described event and rejects non-YouTube media URLs', () => {
  const event = validateCmsPost({
    postType: 'event',
    status: 'published',
    title: 'Community open day',
    eventStart: '2027-01-20T10:00:00Z',
    eventEnd: '2027-01-20T12:00:00Z',
    location: 'Kumasi',
  });
  const invalidMedia = validateCmsPost({
    postType: 'gallery',
    status: 'draft',
    title: 'Field update',
    youtubeUrl: 'https://example.com/video',
  });

  assert.ok('value' in event);
  assert.deepEqual(invalidMedia, {
    error: 'YouTube links must use a supported YouTube URL.',
  });
});
