export const siteConfig = {
  companyName: 'Chapa Kazi Business Services',
  shortName: 'CKBS',
  tagline: 'Accounting, Tax & Business Services',
  title: 'CKBS | Accounting, Tax & Business Services in UAE',
  description:
    'Chapa Kazi Business Services provides accounting, bookkeeping, VAT, corporate tax, financial reporting and smart business solutions for businesses in the UAE and beyond.',
  url: import.meta.env.VITE_SITE_URL || 'https://www.ckbs.ae',
  locale: 'en_AE',

  /**
   * Original Chapa Kazi Business Services logo asset (500x241 transparent PNG),
   * preserved without altering typography, colours, or proportions.
   */
  branding: {
    logoLightSrc: '/logos/ckbs/ckbs-logo-white.png',
    logoDarkSrc: '/logos/ckbs/ckbs-logo.png',
    logoAlt: 'Chapa Kazi Business Services — a SILVERFOX company',
  },

  contact: {
    whatsappDisplay: import.meta.env.VITE_WHATSAPP_DISPLAY || '91937 37373',
    whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '919193737373',
    whatsappHref: `https://wa.me/${(import.meta.env.VITE_WHATSAPP_NUMBER || '919193737373').replace(/\D/g, '')}?text=${encodeURIComponent(
      'Hello CKBS, I would like to book a free consultation.'
    )}`,
    email: import.meta.env.VITE_CONTACT_EMAIL || 'biz@chapakazi.in',
    location: 'United Arab Emirates',
  },

  colors: {
    deepNavy: '#061535',
    royalBlue: '#105991',
    brightCyan: '#18BDEB',
    white: '#FFFFFF',
    lightBg: '#F4F8FC',
  },
};
