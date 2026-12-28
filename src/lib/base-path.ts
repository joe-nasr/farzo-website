/**
 * Shared GitHub Pages base path. Must match `basePath` in next.config.ts.
 * Local development is served from the site root; production is hosted at
 * https://joe-nasr.github.io/farzo-website/.
 */
const isDev = process.env.NODE_ENV === 'development';
const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim();
const rawBasePath = isDev ? '' : configuredBasePath || '/farzo-website';

export const BASE_PATH = rawBasePath ? `/${rawBasePath.replace(/^\/+|\/+$/g, '')}` : '';

/** Prefix an app path with the production base path, without double-prefixing. */
export function withBasePath(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (!BASE_PATH) return normalized;
  if (normalized === BASE_PATH || normalized.startsWith(`${BASE_PATH}/`)) return normalized;
  return `${BASE_PATH}${normalized}`;
}
