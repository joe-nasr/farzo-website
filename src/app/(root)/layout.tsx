import type { ReactNode } from 'react';

/**
 * Root layout for the `/` redirect page. Locale pages have their own root
 * layout under `src/app/[locale]/layout.tsx`.
 */
export default function RootRedirectLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar-EG" dir="rtl">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          backgroundColor: '#f7f5ef',
          color: '#0b2a3a',
          fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
        }}
      >
        {children}
      </body>
    </html>
  );
}
