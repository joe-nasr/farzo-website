import type { Metadata } from 'next';
import { withBasePath } from '@/lib/base-path';
import { pageUrl, routes } from '@/lib/links';
import { RootRedirect } from '@/components/RootRedirect';

// Compatibility redirect for the unprefixed /experiences path. Locale pages
// live under /ar-EG/ and /en/; send visitors to the Arabic experiences page.
const target = withBasePath('/ar-EG/experiences/');
const englishTarget = withBasePath('/en/experiences/');
const arabicExperiencesUrl = pageUrl('ar-EG', routes.experiences);

export const metadata: Metadata = {
  title: 'FARZO',
  alternates: {
    canonical: arabicExperiencesUrl,
  },
  robots: { index: false, follow: true },
};

export default function ExperiencesRedirectPage() {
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
          <p style={{ margin: 0 }}>جارٍ تحويلك إلى صفحة التجارب في النسخة العربية…</p>
          <p lang="en" dir="ltr" style={{ margin: '0.25rem 0 1rem', fontSize: '0.9rem' }}>
            Redirecting you to the Arabic experiences page…
          </p>
          <p style={{ margin: 0 }}>
            <a href={target} hrefLang="ar-EG" style={{ color: '#0e4a32', fontWeight: 600 }}>
              افتح صفحة التجارب بالعربية
            </a>
            {' / '}
            <a href={englishTarget} hrefLang="en" style={{ color: '#0e4a32', fontWeight: 600 }}>
              Open English experiences
            </a>
          </p>
        </div>
      </main>
    </>
  );
}
