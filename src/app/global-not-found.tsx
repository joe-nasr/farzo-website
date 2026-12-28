import type { Metadata } from 'next';
import Link from 'next/link';
import { Baloo_2, Baloo_Bhaijaan_2, IBM_Plex_Sans_Arabic, Inter } from 'next/font/google';
import { REGISTRATION_FORM_URL } from '@/lib/config';
import { dictionaries } from '@/content';
import './globals.css';

const baloo2 = Baloo_2({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-baloo-2', display: 'swap' });
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-inter', display: 'swap' });
const balooBhaijaan2 = Baloo_Bhaijaan_2({
  subsets: ['arabic', 'latin'],
  weight: ['600', '700'],
  variable: '--font-baloo-bhaijaan-2',
  display: 'swap',
});
const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-sans-arabic',
  display: 'swap',
});

const fontVariables = [
  baloo2.variable,
  inter.variable,
  balooBhaijaan2.variable,
  ibmPlexSansArabic.variable,
].join(' ');

export const metadata: Metadata = {
  title: '404 — FARZO',
  description: 'The page you are looking for could not be found. / الصفحة اللي بتدور عليها مش موجودة.',
  robots: { index: false, follow: false },
};

/**
 * Global fallback 404 for unmatched URLs on the static GitHub Pages export.
 * Shown in Arabic (default) and English together; next/link adds the production
 * basePath automatically.
 */
export default function GlobalNotFound() {
  const ar = dictionaries['ar-EG'];
  const en = dictionaries.en;

  return (
    <html lang="ar-EG" dir="rtl" className={fontVariables}>
      <body className="min-h-dvh bg-sand font-sans text-navy antialiased">
        <main className="container flex min-h-dvh flex-col justify-center py-12">
          <div className="mx-auto w-full max-w-5xl rounded-[2rem] border border-navy/10 bg-white p-6 sm:p-10">
            <p aria-hidden="true" className="font-display text-[4.5rem] font-bold leading-none text-green sm:text-[6.5rem]">
              404
            </p>

            <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-10">
              <div lang="ar-EG" dir="rtl">
                <h1 className="text-3xl font-semibold leading-[1.4]">{ar.notFound.title}</h1>
                <p className="mt-3 text-base leading-8 text-navy/70">{ar.notFound.body}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="/ar-EG/"
                    className="inline-flex min-h-11 items-center justify-center rounded-full bg-navy px-5 py-2.5 text-sm font-semibold leading-6 text-white transition-colors hover:bg-forest"
                  >
                    {ar.notFound.homeCta}
                  </Link>
                  <Link
                    href="/ar-EG/experiences/"
                    className="inline-flex min-h-11 items-center justify-center rounded-full border border-navy/20 bg-white px-5 py-2.5 text-sm font-semibold leading-6 text-navy transition-colors hover:border-navy hover:bg-sand"
                  >
                    {ar.notFound.experiencesCta}
                  </Link>
                </div>
              </div>

              <div lang="en" dir="ltr" className="border-t border-navy/10 pt-8 md:border-s md:border-t-0 md:ps-10 md:pt-0">
                <h2 className="text-3xl font-semibold leading-[1.3]">{en.notFound.title}</h2>
                <p className="mt-3 text-base leading-8 text-navy/70">{en.notFound.body}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="/en/"
                    className="inline-flex min-h-11 items-center justify-center rounded-full bg-navy px-5 py-2.5 text-sm font-semibold leading-6 text-white transition-colors hover:bg-forest"
                  >
                    {en.notFound.homeCta}
                  </Link>
                  <Link
                    href="/en/experiences/"
                    className="inline-flex min-h-11 items-center justify-center rounded-full border border-navy/20 bg-white px-5 py-2.5 text-sm font-semibold leading-6 text-navy transition-colors hover:border-navy hover:bg-sand"
                  >
                    {en.notFound.experiencesCta}
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-navy/10 pt-6">
              <a
                href={REGISTRATION_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold leading-6 text-white transition-colors hover:bg-forest"
              >
                {en.common.registerInterest}
                <span dir="ltr" className="text-white/70">
                  ↗
                </span>
              </a>
              <a
                href={REGISTRATION_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold leading-6 text-navy underline decoration-orange decoration-2 underline-offset-[6px] hover:text-forest"
              >
                {ar.common.registerInterest}
              </a>
              <span className="text-sm leading-6 text-navy/60">
                <span dir="ltr" className="ltr-isolate">
                  {en.common.opensInNewTab}
                </span>
              </span>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
