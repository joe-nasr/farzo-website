'use client';

import { OPEN_ONBOARDING_EVENT } from '@/lib/onboarding';

type OnboardingTriggerProps = {
  label: string;
  className?: string;
};

/** Lets a visitor reopen the three-step introduction from the footer at any time. */
export function OnboardingTrigger({ label, className }: OnboardingTriggerProps) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_ONBOARDING_EVENT))}
      className={className}
    >
      {label}
    </button>
  );
}
