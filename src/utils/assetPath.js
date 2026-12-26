/**
 * Resolves static file paths inside `public/` against Vite's configured `base`
 * (e.g., `/ashutosh-portfolio/` on GitHub Pages) while leaving external URLs,
 * `mailto:`, `tel:`, `data:`, and `#hash` links untouched.
 */
export function withBasePath(path) {
  if (!path) return '';
  if (/^(https?:|mailto:|tel:|data:|#)/i.test(path)) return path;

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;

  return `${normalizedBase}${normalizedPath}`;
}
