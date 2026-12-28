'use client';

import { useEffect } from 'react';

/**
 * Client-side fallback redirect for the root `/` page. The page also includes a
 * static `<meta http-equiv="refresh">` and a visible fallback link so it works
 * without JavaScript.
 */
export function RootRedirect({ href }: { href: string }) {
  useEffect(() => {
    window.location.replace(href);
  }, [href]);

  return null;
}
