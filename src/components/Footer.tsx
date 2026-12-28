import { Link } from '@/i18n/navigation';
import { navRoutes, routes } from '@/lib/links';
import type { Dictionary } from '@/content/types';
import { ContactChannels } from './ContactChannels';
import { LanguageToggle } from './LanguageToggle';
import { Logo } from './Logo';
import { OnboardingTrigger } from './OnboardingTrigger';
import { MapPin } from './icons';

type FooterProps = {
  dict: Dictionary;
};

const linkClass =
  'inline-flex rounded-md py-1.5 text-sm leading-6 text-navy/70 underline-offset-4 transition-colors hover:text-navy hover:underline';

export function Footer({ dict }: FooterProps) {
  const { common, brand, nav, footer, language } = dict;
  const year = new Date().getFullYear();
  const copyright = footer.copyright.replace('{year}', String(year));

  const exploreLinks = [
    { href: navRoutes.experiences, label: nav.experiences },
    { href: navRoutes.safetyWelfare, label: nav.safetyWelfare },
    { href: navRoutes.partners, label: nav.partners },
    { href: navRoutes.contact, label: nav.contact },
  ];

  const companyLinks = [
    { href: navRoutes.home, label: nav.home },
    { href: navRoutes.ourStory, label: nav.ourStory },
    { href: navRoutes.about, label: nav.about },
  ];

  const legalLinks = [
    { href: routes.privacy, label: nav.privacy },
    { href: routes.terms, label: nav.terms },
  ];

  return (
    <footer className="border-t border-navy/10 bg-white">
      <div className="container py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link
              href={routes.home}
              aria-label={brand.logoAlt}
              className="inline-flex rounded-3xl bg-white p-1"
            >
              <Logo alt={brand.logoAlt} size={116} />
            </Link>
            <p className="mt-3 max-w-sm text-lg font-medium leading-8 text-navy">{brand.description}</p>
            <div className="mt-6 max-w-md border-s-2 border-orange ps-4">
              <p className="text-sm font-semibold leading-6 text-navy">{footer.clarificationTitle}</p>
              <p className="mt-1 text-sm leading-7 text-navy/70">{brand.clarification}</p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1 xl:grid-cols-2">
            <nav aria-label={footer.exploreTitle}>
              <h2 className="font-display text-base font-semibold text-navy">{footer.exploreTitle}</h2>
              <ul className="mt-3 flex flex-col items-start gap-1">
                {exploreLinks.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label={footer.companyTitle}>
              <h2 className="font-display text-base font-semibold text-navy">{footer.companyTitle}</h2>
              <ul className="mt-3 flex flex-col items-start gap-1">
                {companyLinks.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <OnboardingTrigger label={footer.howItWorks} className={linkClass} />
                </li>
              </ul>
            </nav>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display text-base font-semibold text-navy">{footer.contactTitle}</h2>
            <p className="mt-3 inline-flex items-center gap-2 text-sm leading-6 text-navy/70">
              <MapPin className="h-4 w-4 shrink-0 text-forest" />
              <span>
                {common.location}: {common.locationValue}
              </span>
            </p>
            <ContactChannels common={common} variant="light" className="mt-4 sm:grid-cols-2 lg:grid-cols-1" />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-navy/10 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2">
            <p className="text-sm leading-6 text-navy/65">{copyright}</p>
            <nav aria-label={footer.legalTitle}>
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {legalLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="rounded-md text-sm leading-6 text-navy/65 underline-offset-4 hover:text-navy hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <LanguageToggle labels={language} />
        </div>
      </div>
    </footer>
  );
}
