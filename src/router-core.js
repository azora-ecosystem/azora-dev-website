export function matchPath(pattern, pathname) {
  if (pattern === '*') return {}
  const patternParts = pattern.split('/').filter(Boolean)
  const pathParts = pathname.split('/').filter(Boolean)
  if (patternParts.length !== pathParts.length) return null

  const params = {}
  for (let index = 0; index < patternParts.length; index += 1) {
    const expected = patternParts[index]
    const actual = pathParts[index]
    if (expected.startsWith(':')) {
      try {
        params[expected.slice(1)] = decodeURIComponent(actual)
      } catch {
        return null
      }
    } else if (expected !== actual) {
      return null
    }
  }
  return params
}

// Preserve bookmarks from when the forum occupied the root.
export function legacyForumUrl(pathname, search) {
  if (pathname !== '/') return null
  const params = new URLSearchParams(search)
  return ['kind', 'sort', 'search', 'tag', 'page'].some(key => params.has(key))
    ? '/forum' + search : null
}
