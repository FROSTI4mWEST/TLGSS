import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRoute, buildPath } from './routing';
import { validateSecurityRequest } from './securityQuote';

test('parseRoute resolves TLG Security pages and service slugs cleanly', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home' });
  assert.deepEqual(parseRoute('/about/'), { page: 'about' });
  assert.deepEqual(parseRoute('/events'), { page: 'events' });
  assert.deepEqual(parseRoute('/blogs'), { page: 'blogs' });
  assert.deepEqual(parseRoute('/news'), { page: 'blogs' });
  assert.deepEqual(parseRoute('/services/bullion-escort'), {
    page: 'services',
    slug: 'bullion-escort',
  });
  assert.deepEqual(parseRoute('/contact', '?service=mine-perimeter'), {
    page: 'contact',
    service: 'mine-perimeter',
  });
  assert.deepEqual(parseRoute('/faqs'), { page: 'faqs' });
});

test('parseRoute returns not-found for unknown paths and invalid service slugs', () => {
  assert.deepEqual(parseRoute('/unknown-sector'), {
    page: 'not-found',
    path: '/unknown-sector',
  });
  assert.deepEqual(parseRoute('/services/residential'), {
    page: 'not-found',
    path: '/services/residential',
  });
  assert.equal(buildPath({ page: 'services', slug: 'command-surveillance' }), '/services/command-surveillance');
  assert.equal(buildPath({ page: 'events' }), '/events');
  assert.equal(buildPath({ page: 'blogs' }), '/news');
});

test('validateSecurityRequest catches missing required fields and accepts valid entries', () => {
  const invalid = validateSecurityRequest({
    contactName: '',
    companyName: '',
    phone: '123',
    email: 'bad-email',
    siteLocation: '',
    service: '',
    siteAuditRequested: true,
    notes: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.contactName);
  assert.ok(invalid.errors.companyName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.siteLocation);
  assert.ok(invalid.errors.service);

  const valid = validateSecurityRequest({
    contactName: 'Kwabena Osei',
    companyName: 'TLG Mining Block B',
    phone: '+233 24 910 8820',
    email: 'ops@tlgmining.com',
    siteLocation: 'Obuasi East Concession',
    service: 'mine-perimeter',
    siteAuditRequested: true,
    notes: '24/7 pit perimeter',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
