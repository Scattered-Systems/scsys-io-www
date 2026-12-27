/** Public company copy. Product direction is distinct from availability. */
export type NavLink = { label: string; href: string };
export type SocialLink = { label: string; handle: string; href: string };
export type Fact = { label: string; value: string };

const contact = { label: 'Get in touch', href: 'mailto:support@scsys.io' };

const journal = {
  label: 'Journal',
  href: '/blog',
  description: 'Notes from Scattered-Systems on the products we’re building.',
  fallback: 'The Journal is coming soon.',
} as const;

export const SITE = {
  name: 'Scattered-Systems',
  short: 'scsys',
  title: 'Scattered-Systems',
  url: 'https://scsys.io',
  author: {
    name: 'Joe McCain III',
    alias: 'FL03',
    role: 'Founder',
    company: 'Scattered-Systems, LLC',
    companyUrl: 'https://scsys.io',
    location: 'United States',
    // Retained for the existing, unused HUD component.
    coords: '38.9072°N · 77.0369°W',
  },
  tagline: 'Harmonizing compute. Distributing possibility.',
  intro:
    'Scattered-Systems is building a digital workspace that fits the way you research, write, and work with others.',
  hero: {
    lines: ['Digital spaces', 'you can shape.'],
    primary: { label: 'Explore the ecosystem', href: '/#ecosystem' },
  },
  nav: [
    { label: 'Ecosystem', href: '/#ecosystem' },
    { label: 'Proton', href: '/#proton' },
    { label: 'Reaction', href: '/#reaction' },
    { label: 'About', href: '/about' },
    journal,
  ] satisfies NavLink[],
  socials: [
    {
      label: 'GitHub',
      handle: 'scattered-systems',
      href: 'https://github.com/scattered-systems',
    },
    { label: 'X', handle: '@scsys_io', href: 'https://x.com/scsys_io' },
    {
      label: 'Email',
      handle: 'support@scsys.io',
      href: 'mailto:support@scsys.io',
    },
  ] satisfies SocialLink[],
  email: 'support@scsys.io',
  cta: contact,
  ecosystem: {
    title: 'From a first draft to a shared project.',
    lede: 'Imagine writing a field guide. You’ve gathered maps, notes, and sketches. Now a friend wants to help. How do you work on the same guide when you each organize things differently?',
  },
  proton: {
    name: 'Proton',
    title: 'A space of your own',
    lede: 'We’re designing Proton as a personal workspace. The idea is to arrange your maps and notes alongside a draft, then pick up where you left off when you come back.',
    cta: {
      label: 'Ask about Proton',
      href: 'mailto:support@scsys.io?subject=Proton',
    },
  },
  reaction: {
    name: 'Reaction',
    title: 'A way to work together',
    lede: 'Our vision for Reaction is to connect independent workspaces. You could organize the guide by chapter while your friend works by location, both contributing to the same project.',
    cta: {
      label: 'Ask about Reaction',
      href: 'mailto:support@scsys.io?subject=Reaction',
    },
  },
  aboutTitle: 'About Scattered-Systems',
  about: [
    'Joe McCain III founded Scattered-Systems to give people more say in how they work online. We’re building an ecosystem of connected products that lets each person shape their own digital space.',
    'Proton is our vision for a personal workspace. Reaction explores how people and organizations could work together across those spaces.',
  ],
  facts: [
    { label: 'Company', value: 'Scattered-Systems, LLC' },
    { label: 'Founder', value: 'Joe McCain III' },
    { label: 'Product direction', value: 'Proton · Reaction' },
  ] satisfies Fact[],
  contact: {
    title: 'How do you work?',
    description:
      'Tell us what you’d want in your workspace, or ask us about our plans for Proton and Reaction.',
  },
  journal,
} as const;
export type Site = typeof SITE;
export default SITE;
