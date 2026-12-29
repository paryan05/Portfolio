/**
 * Resolve a file in public/ relative to Vite's base URL so paths work on
 * root domains and subpath hosts like GitHub Pages (/<repo>/).
 */
export function asset(path) {
  if (!path || /^(https?:|data:|blob:)/.test(path)) return path
  const clean = path.replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${clean}`
}
