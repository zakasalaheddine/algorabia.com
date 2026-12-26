// ─────────────────────────────────────────────────────────────────────────────
// Site-wide config — edit these in one place.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Algorabia',
  legalName: 'Algorabia LLC',
  url: 'https://algorabia.com',
  // SEO
  title: 'Algorabia — Web Development & AI Solutions for Commerce',
  description:
    'Algorabia is a web development and AI studio specializing in ecommerce and media buying. We design, build, and integrate the systems that turn traffic into revenue.',
  ogImage: '/og.png', // 1200×630 — drop a real image in /public to override
  locale: 'en',
  themeColor: '#0B0A09',
} as const;

// Primary actions — swap these for your real links.
export const CONTACT = {
  email: 'contact@algorabia.com',
  // Cal.com booking slug — the part after cal.com/. Pointing at a specific
  // event (".../15min") opens the contained calendar view directly, rather
  // than the sparse event-type chooser. Clicking "Book a Call" opens it in a popup.
  calLink: 'algorabia/15min',
  // Fallback URL used if JS is disabled (links straight to the Cal.com page).
  bookingUrl: 'https://cal.com/algorabia/15min',
} as const;

export const NAV = [
  { label: 'Services', href: '/#services' },
  { label: 'Work', href: '/#work' },
  { label: 'Contact', href: '/#contact' },
] as const;
