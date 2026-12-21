import assert from 'node:assert/strict'
import test from 'node:test'
import { matchPath } from '../src/router-core.js'

test('route matching is exact and extracts decoded parameters', () => {
  assert.deepEqual(matchPath('/p/:slug', '/p/llvm-arrays'), { slug: 'llvm-arrays' })
  assert.deepEqual(matchPath('/u/:username', '/u/Azora%20Dev'), { username: 'Azora Dev' })
  assert.equal(matchPath('/p/:slug', '/p/a/extra'), null)
  assert.equal(matchPath('/p/:slug', '/tags/a'), null)
})

test('malformed URL parameters fail closed and wildcard routes match', () => {
  assert.equal(matchPath('/p/:slug', '/p/%E0%A4%A'), null)
  assert.deepEqual(matchPath('*', '/anything/here'), {})
  assert.deepEqual(matchPath('/', '/'), {})
})

import { legacyForumUrl } from '../src/router-core.js'

test('old feed bookmarks preserve filters and pagination without redirect loops', () => {
  const search = '?kind=question&tag=engine&page=2&search=a%20b'
  assert.equal(legacyForumUrl('/', search), '/forum' + search)
  assert.equal(legacyForumUrl('/forum', search), null)
  assert.equal(legacyForumUrl('/', '?utm_source=github'), null)
})
