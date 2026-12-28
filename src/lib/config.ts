export const REGISTRATION_FORM_URL =
  process.env.NEXT_PUBLIC_REGISTRATION_FORM_URL ||
  'https://docs.google.com/forms/d/e/1FAIpQLSep-UeVWahMRsKupPcWsTcwcOxG_tl9E8db17ierd_jyU5pEA/viewform?usp=sharing&ouid=113106415634719964608';

export const INSTAGRAM_URL = process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/farzo.eg/';

export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'joenasr.business@gmail.com';

export const CONTACT_PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE || '01143773222';

export const CONTACT_PHONE_TEL = `tel:${CONTACT_PHONE.replace(/[^\d+]/g, '')}`;

/** Optional. Only shown when the owner supplies an approved WhatsApp number. */
export const WHATSAPP_URL = (() => {
  const raw = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').replace(/[^\d]/g, '');
  return raw ? `https://wa.me/${raw}` : null;
})();

/** Reserved for an owner-approved inquiry endpoint. Blank by default; no fake submissions. */
export const INQUIRY_ENDPOINT = process.env.INQUIRY_ENDPOINT || '';

export const SITE_NAME = 'FARZO';
export const LOGO_PATH = '/brand/logo.png';
export const OG_IMAGE_PATH = '/brand/og-image.png';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
