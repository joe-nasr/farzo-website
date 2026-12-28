import type {
  AudienceKey,
  ExperienceBlockKey,
  ExperienceSlug,
  FaqKey,
  PartnerStrengthKey,
  PositioningKey,
  PrincipleKey,
  PrivacySectionKey,
  SafetyDocKey,
  TermsSectionKey,
} from '@/lib/content-keys';

export type PageMeta = {
  title: string;
  description: string;
};

export type BrandBlock = {
  label: string;
  body: string;
};

export type StaticPageKey = 'home' | 'experiences' | 'ourStory' | 'safetyWelfare' | 'about' | 'partners' | 'contact' | 'privacy' | 'terms' | 'notFound';

export type Dictionary = {
  meta: {
    siteName: string;
    ogImageAlt: string;
    pages: Record<StaticPageKey, PageMeta>;
    experiences: Record<ExperienceSlug, PageMeta>;
  };
  brand: {
    logoAlt: string;
    positioningLine: string;
    description: string;
    safetyLine: string;
    beginnerLine: string;
    aswanLine: string;
    partnersLine: string;
    clarification: string;
    storyTitle: string;
    story: string;
    storyCta: string;
    mission: BrandBlock;
    vision: BrandBlock;
    purpose: BrandBlock;
    whatWeSell: BrandBlock;
    whatWeDoNotSell: BrandBlock;
  };
  common: {
    skipToContent: string;
    registerInterest: string;
    askAboutExperience: string;
    exploreInitialExperiences: string;
    viewExperience: string;
    viewAllExperiences: string;
    detailsToConfirm: string;
    availabilityToConfirm: string;
    coreLaunchExperience: string;
    initialRangeStatus: string;
    opensInNewTab: string;
    instagram: string;
    email: string;
    phone: string;
    whatsapp: string;
    location: string;
    locationValue: string;
    contactChannelsLabel: string;
    breadcrumbLabel: string;
    backHome: string;
    learnMore: string;
  };
  language: {
    switcherLabel: string;
    arabic: string;
    english: string;
    switchToArabic: string;
    switchToEnglish: string;
    current: string;
  };
  nav: {
    primaryLabel: string;
    footerLabel: string;
    legalLabel: string;
    home: string;
    experiences: string;
    safetyWelfare: string;
    ourStory: string;
    partners: string;
    contact: string;
    about: string;
    privacy: string;
    terms: string;
    howItWorks: string;
    openMenu: string;
    closeMenu: string;
    mobileMenuTitle: string;
    headerDescriptor: string;
  };
  footer: {
    exploreTitle: string;
    companyTitle: string;
    legalTitle: string;
    contactTitle: string;
    clarificationTitle: string;
    copyright: string;
    howItWorks: string;
  };
  onboarding: {
    dialogLabel: string;
    stepCounter: string;
    skip: string;
    back: string;
    next: string;
    close: string;
    contactPrompt: string;
    steps: {
      who: { title: string; body: string };
      safety: { title: string; body: string };
      start: { title: string; body: string };
    };
  };
  principles: {
    eyebrow: string;
    title: string;
    intro: string;
    items: Record<PrincipleKey, { title: string; meaning: string }>;
  };
  audiences: {
    eyebrow: string;
    title: string;
    intro: string;
    items: Record<AudienceKey, { title: string; offer: string }>;
  };
  faq: {
    eyebrow: string;
    title: string;
    intro: string;
    items: Record<FaqKey, { question: string; answer: string }>;
  };
  registerCta: {
    eyebrow: string;
    title: string;
    body: string;
    note: string;
    speakFirst: string;
    channelsTitle: string;
  };
  home: {
    hero: {
      eyebrow: string;
      title: string;
      body: string;
      note: string;
      artLocation: string;
      artCaption: string;
      artThemes: { nile: string; desert: string; heritage: string };
      artLabel: string;
    };
    trust: { eyebrow: string; title: string; intro: string };
    experiences: { eyebrow: string; title: string; intro: string; cta: string };
    audiences: { eyebrow: string; title: string; intro: string };
    aswan: {
      eyebrow: string;
      title: string;
      body1: string;
      body2: string;
      placeholderLabel: string;
      placeholderNote: string;
      artDirectionTitle: string;
      artDirection: string;
      themes: Record<'nile' | 'desert' | 'heritage', { title: string; line: string }>;
    };
    story: { eyebrow: string; cta: string };
    partners: {
      eyebrow: string;
      title: string;
      intro: string;
      hotelsTitle: string;
      hotelsAudience: string;
      agenciesTitle: string;
      agenciesAudience: string;
      cta: string;
    };
    faq: { eyebrow: string; title: string; intro: string };
  };
  experiences: {
    eyebrow: string;
    title: string;
    intro: string;
    note: string;
    items: Record<ExperienceSlug, { name: string; summary: string; status: 'core' | 'initial' }>;
    detail: {
      overviewTitle: string;
      detailsTitle: string;
      detailsIntro: string;
      blocks: Record<ExperienceBlockKey, string>;
      registerTitle: string;
      registerBody: string;
      registerNote: string;
      contactTitle: string;
      contactBody: string;
      otherTitle: string;
      otherIntro: string;
      statusTitle: string;
      initialStatusNote: string;
      coreStatusNote: string;
      artworkLabel: string;
    };
  };
  pages: {
    ourStory: {
      hero: { eyebrow: string; title: string; intro: string };
      editorial: { eyebrow: string; title: string };
      brandSection: { eyebrow: string; title: string };
      accent: { eyebrow: string; title: string; body: string };
    };
    safety: {
      hero: { eyebrow: string; title: string; intro: string };
      foundation: { eyebrow: string; title: string; body: string };
      principlesSection: { eyebrow: string; title: string; intro: string };
      docs: {
        eyebrow: string;
        title: string;
        intro: string;
        pendingBadge: string;
        items: Record<SafetyDocKey, { title: string; body: string }>;
      };
    };
    about: {
      hero: { eyebrow: string; title: string; intro: string };
      model: { eyebrow: string; title: string; body: string };
      brandSection: { eyebrow: string; title: string };
      commercial: { eyebrow: string; title: string; body: string };
      offer: { eyebrow: string; title: string };
      principlesSection: { eyebrow: string; title: string; intro: string };
      positioning: { eyebrow: string; title: string; intro: string; items: Record<PositioningKey, string> };
    };
    partners: {
      hero: { eyebrow: string; title: string; intro: string };
      approach: { eyebrow: string; title: string; body: string };
      segments: {
        hotelsAudience: string;
        hotelsTitle: string;
        agenciesAudience: string;
        agenciesTitle: string;
      };
      strengths: { eyebrow: string; title: string; items: Record<PartnerStrengthKey, { title: string; body: string }> };
      b2b: { eyebrow: string; title: string; body: string; emailCta: string; phoneCta: string; note: string };
    };
    contact: {
      hero: { eyebrow: string; title: string; intro: string };
      register: { eyebrow: string; title: string; body: string; note: string };
      channels: { eyebrow: string; title: string; intro: string };
      location: { eyebrow: string; title: string; body: string; pending: string };
      help: { title: string; body: string };
    };
    privacy: {
      hero: { eyebrow: string; title: string; intro: string };
      sections: Record<PrivacySectionKey, { title: string; body: string }>;
    };
    terms: {
      hero: { eyebrow: string; title: string; intro: string };
      sections: Record<TermsSectionKey, { title: string; body: string }>;
    };
  };
  legal: {
    draftBadge: string;
    noticeTitle: string;
    noticeBody: string;
    pending: string;
    contactTitle: string;
    contactBody: string;
  };
  notFound: {
    eyebrow: string;
    title: string;
    body: string;
    homeCta: string;
    experiencesCta: string;
    langLabel: string;
  };
};
