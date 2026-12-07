// Site-wide settings: name, navigation, SEO defaults, analytics.
// Edit here; components read everything from this file.

export const site = {
  name: 'Shubham Bhauka',
  url: 'https://shubhambhauka.com',
  domain: 'shubhambhauka.com',
  title: 'Shubham Bhauka · Chartered Accountant, Bengaluru',
  description:
    'Chartered Accountant in Bengaluru. Finance, tax, equity markets, economics and the ideas that make life richer.',
  locale: 'en_IN',
  lang: 'en-IN',
  ogImage: '/og.png',
  themeColor: { light: '#fbfaf7', dark: '#0f1216' },

  // Main navigation (header, mobile menu, footer).
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about/' },
    { label: 'Content', href: '/content/' },
    { label: 'Travel', href: '/travel/' },
    { label: 'Community', href: '/community/' },
    { label: 'Links', href: '/contact/' },
  ],

  // Short legal note in every footer. Full text lives on /disclaimer.
  footerNote:
    'Everything here is for education and personal opinion only. It is not professional, tax, legal or investment advice.',

  // Microsoft Clarity (free): visitors, heatmaps, session recordings. Dashboard: https://clarity.microsoft.com
  // [FILL] Paste the Project ID from Clarity → Settings → Setup (looks like "abc123xyz9"). Empty = off.
  // Loads after the page has finished loading, so it never slows the first paint.
  analytics: {
    clarityProjectId: 'zpb13u3niy',
  },
};

export type Site = typeof site;
