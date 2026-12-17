import assert from 'node:assert/strict';
import test from 'node:test';
import { buildPath, parseRoute } from './routing';

test('resolves and builds the CMS admin route', () => {
  const route = parseRoute('/admin/');

  assert.deepEqual(route, { page: 'admin' });
  assert.equal(buildPath(route), '/admin');
});
