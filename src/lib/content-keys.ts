export const experienceSlugs = [
  'first-ride-aswan',
  'nile-sunrise-sunset',
  'desert-explorer',
  'nubian-heritage-journey',
] as const;

export type ExperienceSlug = (typeof experienceSlugs)[number];

export const principleKeys = ['safety', 'welfare', 'education', 'identity', 'growth'] as const;
export type PrincipleKey = (typeof principleKeys)[number];

export const audienceKeys = ['tourists', 'beginners', 'developing', 'locals', 'hotels', 'agencies'] as const;
export type AudienceKey = (typeof audienceKeys)[number];

export const positioningKeys = [
  'management',
  'beginnerJourney',
  'safety',
  'welfare',
  'storytelling',
  'consistency',
  'digital',
  'brand',
] as const;
export type PositioningKey = (typeof positioningKeys)[number];

export const faqKeys = [
  'whatIsFarzo',
  'whatDoesFarzoSell',
  'whoFor',
  'where',
  'availability',
  'register',
  'safety',
  'partners',
  'details',
] as const;
export type FaqKey = (typeof faqKeys)[number];

export const experienceBlockKeys = [
  'duration',
  'price',
  'inclusions',
  'meetingPoint',
  'requirements',
  'availability',
] as const;
export type ExperienceBlockKey = (typeof experienceBlockKeys)[number];

export const privacySectionKeys = ['controller', 'data', 'use', 'sharing', 'choices', 'contact'] as const;
export type PrivacySectionKey = (typeof privacySectionKeys)[number];

export const termsSectionKeys = ['entity', 'website', 'interest', 'bookings', 'liability', 'contact'] as const;
export type TermsSectionKey = (typeof termsSectionKeys)[number];

export const partnerStrengthKeys = ['management', 'safety', 'quality', 'communication'] as const;
export type PartnerStrengthKey = (typeof partnerStrengthKeys)[number];

export const safetyDocKeys = ['procedures', 'welfare', 'insurance', 'team'] as const;
export type SafetyDocKey = (typeof safetyDocKeys)[number];

export function isExperienceSlug(value: string): value is ExperienceSlug {
  return (experienceSlugs as readonly string[]).includes(value);
}
