// Site-wide settings: name, navigation, SEO defaults, analytics.
// Edit here; components read everything from this file.

export const site = {
  name: 'Shubham Bhauka',
  url: 'https://shubhambhauka.com',
  domain: 'shubhambhauka.com',
  title: 'Shubham Bhauka · Chartered Accountant, Bengaluru',
  description:
    'Chartered Accountant in Bengaluru. Writing about finance, tax, equity markets, economics and the ideas that make life richer.',
  locale: 'en_IN',
  lang: 'en-IN',
  ogImage: '/og.png',
  themeColor: { light: '#fbfaf7', dark: '#0f1216' },

  // Main navigation (header, mobile menu, footer).
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about/' },
    { label: 'Writing', href: '/writing/' },
    { label: 'Travel', href: '/travel/' },
    { label: 'Community', href: '/community/' },
    { label: 'Links', href: '/contact/' },
  ],

  // Short legal note in every footer. Full text lives on /disclaimer.
  footerNote:
    'Everything here is for education and personal opinion only. It is not professional, tax, legal or investment advice.',

  // Privacy-friendly analytics. Off by default; no cookies either way.
  // To turn on: create a free GoatCounter site, put its code below, set enabled: true.
  // Dashboard: https://shubhambhauka.goatcounter.com (free GoatCounter account, code "shubhambhauka").
  analytics: {
    enabled: true,
    provider: 'goatcounter' as const,
    goatcounterCode: 'shubhambhauka',
  },
};

export type Site = typeof site;
