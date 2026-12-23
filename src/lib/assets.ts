/**
 * Resolves public/ and src/assets/ paths cleanly on both root dev/preview (/)
 * and GitHub Pages subpaths (/copperlinux-site/).
 */
export function assetUrl(path: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}
