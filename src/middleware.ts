import createMiddleware from 'next-intl/middleware';
import { routing } from '@/i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Only real static assets bypass the middleware. Unknown paths that happen to
  // contain a dot (for example /foo.bar) still pass through it so they are
  // rewritten to a locale route and render the localized bilingual 404 page.
  matcher: '/((?!api|trpc|_next|_vercel|brand/|favicon\\.ico|robots\\.txt|sitemap\\.xml).*)',
};
