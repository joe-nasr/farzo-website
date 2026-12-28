'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { REGISTRATION_FORM_URL } from '@/lib/config';
import { ONBOARDING_STORAGE_KEY, OPEN_ONBOARDING_EVENT } from '@/lib/onboarding';
import type { Dictionary } from '@/content/types';
import { cn } from '@/lib/cn';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useScrollLock } from '@/hooks/useScrollLock';
import { ContactChannels } from './ContactChannels';
import { Logo } from './Logo';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from './icons';

type OnboardingOverlayProps = {
  onboarding: Dictionary['onboarding'];
  common: Dictionary['common'];
  brand: Dictionary['brand'];
};

const stepKeys = ['who', 'safety', 'start'] as const;

function readSeen(): boolean {
  try {
    return window.localStorage.getItem(ONBOARDING_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    window.localStorage.setItem(ONBOARDING_STORAGE_KEY, '1');
  } catch {
    // Storage can be unavailable (private mode, blocked cookies). The overlay still works for this visit.
  }
}

/**
 * Lightweight, accessible three-step welcome shown once per visitor.
 * Returning visitors are never blocked. It can be reopened from the footer.
 */
export function OnboardingOverlay({ onboarding, common, brand }: OnboardingOverlayProps) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    markSeen();
    setOpen(false);
  }, []);

  useFocusTrap(open, dialogRef, close);
  useScrollLock(open);

  useEffect(() => {
    let timer = 0;
    if (!readSeen()) {
      timer = window.setTimeout(() => {
        setStep(0);
        setOpen(true);
      }, 650);
    }

    const handleReopen = () => {
      setStep(0);
      setOpen(true);
    };

    window.addEventListener(OPEN_ONBOARDING_EVENT, handleReopen);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(OPEN_ONBOARDING_EVENT, handleReopen);
    };
  }, []);

  const goToStep = (next: number) => {
    setStep(next);
    window.requestAnimationFrame(() => {
      dialogRef.current?.focus({ preventScroll: true });
    });
  };

  if (!open) return null;

  const currentKey = stepKeys[step];
  const current = onboarding.steps[currentKey];
  const counter = onboarding.stepCounter
    .replace('{current}', String(step + 1))
    .replace('{total}', String(stepKeys.length));
  const isLast = step === stepKeys.length - 1;
  const progress = ((step + 1) / stepKeys.length) * 100;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-navy/65 p-4 sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-title"
        aria-describedby="onboarding-body"
        tabIndex={-1}
        className="relative max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-[2rem] border border-navy/10 bg-white p-6 focus:outline-none sm:p-8"
      >
        <div className="flex items-center justify-between gap-4">
          <Logo alt={brand.logoAlt} size={52} />
          <button
            type="button"
            data-autofocus
            onClick={close}
            aria-label={onboarding.close}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition-colors hover:bg-sand"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <span className="shrink-0 text-xs font-semibold leading-5 text-forest">{counter}</span>
          <div
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={stepKeys.length}
            aria-valuenow={step + 1}
            aria-label={counter}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-sand"
          >
            <div
              className="h-full rounded-full bg-green transition-[width] duration-300"
              style={{ width: `${progress}%` } as CSSProperties}
            />
          </div>
        </div>

        <div className="mt-6">
          <h2 id="onboarding-title" className="text-2xl font-semibold leading-snug sm:text-3xl">
            {current.title}
          </h2>
          <p id="onboarding-body" className="mt-3 text-base leading-8 text-navy/75">
            {current.body}
          </p>
        </div>

        {isLast ? (
          <div className="mt-5">
            <a
              href={REGISTRATION_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-center text-sm font-semibold leading-6 text-white transition-colors hover:bg-forest sm:w-auto"
            >
              <span>{common.registerInterest}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="sr-only"> ({common.opensInNewTab})</span>
            </a>
            <p className="mt-5 text-sm font-semibold text-navy">{onboarding.contactPrompt}</p>
            <ContactChannels common={common} variant="light" className="mt-3" onNavigate={close} />
          </div>
        ) : null}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-5">
          <button
            type="button"
            onClick={close}
            className="rounded-md px-2 py-2 text-sm font-semibold text-navy/65 underline-offset-4 transition-colors hover:text-navy hover:underline"
          >
            {isLast ? onboarding.close : onboarding.skip}
          </button>

          <div className="flex items-center gap-2">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => goToStep(step - 1)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-navy/20 bg-white px-5 py-2.5 text-sm font-semibold leading-6 text-navy transition-colors hover:border-navy hover:bg-sand"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 flip-x-rtl" aria-hidden="true" />
                <span>{onboarding.back}</span>
              </button>
            ) : null}

            {!isLast ? (
              <button
                type="button"
                onClick={() => goToStep(step + 1)}
                className={cn(
                  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-navy px-6 py-2.5 text-sm font-semibold leading-6 text-white transition-colors hover:bg-forest',
                )}
              >
                <span>{onboarding.next}</span>
                <ArrowRight className="h-4 w-4 shrink-0 flip-x-rtl" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
