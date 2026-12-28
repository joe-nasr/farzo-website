'use client';

import { useCallback, useRef, useState } from 'react';
import { Link, usePathname } from '@/i18n/navigation';
import { REGISTRATION_FORM_URL } from '@/lib/config';
import { navRoutes, routes } from '@/lib/links';
import type { Dictionary } from '@/content/types';
import { cn } from '@/lib/cn';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useScrollLock } from '@/hooks/useScrollLock';
import { ButtonLink } from './ButtonLink';
import { LanguageToggle } from './LanguageToggle';
import { Logo } from './Logo';
import { ArrowRight, ArrowUpRight, Menu, X } from './icons';

type HeaderProps = {
  nav: Dictionary['nav'];
  common: Dictionary['common'];
  language: Dictionary['language'];
  brand: Dictionary['brand'];
};

const navItems = [
  { key: 'home', href: navRoutes.home },
  { key: 'experiences', href: navRoutes.experiences },
  { key: 'safetyWelfare', href: navRoutes.safetyWelfare },
  { key: 'ourStory', href: navRoutes.ourStory },
  { key: 'partners', href: navRoutes.partners },
  { key: 'contact', href: navRoutes.contact },
] as const;

export function Header({ nav, common, language, brand }: HeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => setOpen(false), []);

  useFocusTrap(open, menuRef, closeMenu);
  useScrollLock(open);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-white">
      <div className="container flex h-20 items-center justify-between gap-3">
        <Link href={routes.home} className="flex shrink-0 items-center gap-3 rounded-2xl bg-white" aria-label={brand.logoAlt}>
          <Logo alt={brand.logoAlt} size={68} priority />
          <span className="hidden max-w-[8.5rem] border-s border-navy/10 ps-3 text-xs font-semibold leading-5 text-navy/65 2xl:block">
            {nav.headerDescriptor}
          </span>
        </Link>

        <nav aria-label={nav.primaryLabel} className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'inline-flex items-center rounded-full px-3 py-2 text-sm font-semibold leading-6 transition-colors duration-200',
                      active ? 'bg-sand text-navy' : 'text-navy/70 hover:bg-sand hover:text-navy',
                    )}
                  >
                    {nav[item.key]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageToggle labels={language} className="hidden sm:inline-flex" />
          <div className="hidden items-center gap-3 xl:flex">
            <Link
              href={routes.contact}
              className="rounded-md px-1 py-2 text-sm font-semibold leading-6 text-navy underline-offset-4 transition-colors hover:text-forest hover:underline"
            >
              {common.askAboutExperience}
            </Link>
            <ButtonLink
              href={REGISTRATION_FORM_URL}
              variant="primary"
              newTab
              newTabNote={common.opensInNewTab}
              className="min-h-11 px-5"
              iconEnd={<ArrowUpRight className="h-4 w-4" />}
            >
              {common.registerInterest}
            </ButtonLink>
          </div>

          <LanguageToggle labels={language} className="sm:hidden" />

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition-colors hover:bg-sand xl:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {open ? (
        <div
          ref={menuRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-menu-title"
          tabIndex={-1}
          className="fixed inset-0 z-50 flex flex-col bg-white xl:hidden"
        >
          <div className="border-b border-navy/10">
            <div className="container flex h-20 items-center justify-between gap-3">
              <Link
                href={routes.home}
                onClick={closeMenu}
                className="flex shrink-0 items-center rounded-2xl bg-white"
                aria-label={brand.logoAlt}
              >
                <Logo alt={brand.logoAlt} size={58} />
              </Link>
              <div className="flex items-center gap-2">
                <LanguageToggle labels={language} onNavigate={closeMenu} />
                <button
                  type="button"
                  data-autofocus
                  onClick={closeMenu}
                  aria-label={nav.closeMenu}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition-colors hover:bg-sand"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="container flex min-h-full flex-col py-6">
              <h2 id="mobile-menu-title" className="sr-only">
                {nav.mobileMenuTitle}
              </h2>

              <nav aria-label={nav.mobileMenuTitle}>
                <ul className="divide-y divide-navy/10 border-y border-navy/10">
                  {navItems.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <li key={item.key}>
                        <Link
                          href={item.href}
                          onClick={closeMenu}
                          aria-current={active ? 'page' : undefined}
                          className="flex items-center justify-between gap-4 py-4 font-display text-2xl font-semibold leading-snug text-navy"
                        >
                          <span className="flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              className={cn('h-2 w-2 rounded-full', active ? 'bg-orange' : 'bg-transparent')}
                            />
                            {nav[item.key]}
                          </span>
                          <ArrowRight className="h-5 w-5 shrink-0 flip-x-rtl text-navy/35" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-7 grid gap-3">
                <ButtonLink
                  href={REGISTRATION_FORM_URL}
                  variant="primary"
                  newTab
                  newTabNote={common.opensInNewTab}
                  className="w-full"
                  iconEnd={<ArrowUpRight className="h-4 w-4" />}
                >
                  {common.registerInterest}
                </ButtonLink>
                <ButtonLink
                  href={routes.contact}
                  variant="secondary"
                  className="w-full"
                  onClick={closeMenu}
                  iconEnd={<ArrowRight className="h-4 w-4 flip-x-rtl" />}
                >
                  {common.askAboutExperience}
                </ButtonLink>
              </div>

              <div className="mt-8 flex items-start gap-3 border-t border-navy/10 pt-6 text-sm leading-7">
                <span className="font-semibold text-navy">{common.location}:</span>
                <span className="text-navy/70">{common.locationValue}</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
