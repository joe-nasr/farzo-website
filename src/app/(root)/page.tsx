import type { Metadata } from 'next';
import { withBasePath } from '@/lib/base-path';
import { pageUrl } from '@/lib/links';
import { RootRedirect } from '@/components/RootRedirect';

// `/` has no locale of its own; send visitors to the Arabic home page.
// Production builds include the GitHub Pages basePath (`/farzo-website/ar-EG/`).
const target = withBasePath('/ar-EG/');
const englishTarget = withBasePath('/en/');
const arabicHomeUrl = pageUrl('ar-EG', '/');

export const metadata: Metadata = {
  title: 'FARZO',
  alternates: {
    canonical: arabicHomeUrl,
  },
  robots: { index: true, follow: true },
};

export default function RootRedirectPage() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <RootRedirect href={target} />
      <main
        lang="ar-EG"
        dir="rtl"
        style={{
          display: 'flex',
          minHeight: '100vh',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ maxWidth: '32rem', textAlign: 'center', lineHeight: 1.9 }}>
          <p style={{ margin: 0 }}>جارٍ تحويلك إلى النسخة العربية من موقع FARZO…</p>
          <p lang="en" dir="ltr" style={{ margin: '0.25rem 0 1rem', fontSize: '0.9rem' }}>
            Redirecting you to the Arabic FARZO website…
          </p>
          <p style={{ margin: 0 }}>
            <a href={target} hrefLang="ar-EG" style={{ color: '#0e4a32', fontWeight: 600 }}>
              افتح الموقع بالعربية
            </a>
            {' / '}
            <a href={englishTarget} hrefLang="en" style={{ color: '#0e4a32', fontWeight: 600 }}>
              Open English site
            </a>
          </p>
        </div>
      </main>
    </>
  );
}
