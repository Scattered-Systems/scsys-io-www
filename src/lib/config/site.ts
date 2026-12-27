/** Public company copy. Product direction is distinct from availability. */
export type NavLink = { label: string; href: string };
export type SocialLink = { label: string; handle: string; href: string };
export type Fact = { label: string; value: string };

const contact = { label: 'Get in touch', href: 'mailto:support@scsys.io' };

const github = {
  label: 'GitHub',
  handle: 'scattered-systems',
  href: 'https://github.com/scattered-systems',
};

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
    'Scattered-Systems is designing connected workspaces for the way you read, write, and work with others.',
  hero: {
    lines: ['Digital spaces', 'you can shape.'],
    primary: { label: 'Explore the ecosystem', href: '/ecosystem' },
  },
  nav: [
    { label: 'Ecosystem', href: '/ecosystem' },
    { label: 'Products', href: '/products' },
    { label: 'Research', href: '/research' },
    { label: 'About', href: '/about' },
    journal,
  ] satisfies NavLink[],
  github,
  socials: [
    github,
    { label: 'X', handle: '@scsys_io', href: 'https://x.com/scsys_io' },
    {
      label: 'Email',
      handle: 'support@scsys.io',
      href: 'mailto:support@scsys.io',
    },
  ] satisfies SocialLink[],
  email: 'support@scsys.io',
  cta: contact,
  proton: {
    name: 'Proton',
    title: 'A personal workspace',
    lede: 'Keep your notes and sources alongside your draft.',
    cta: {
      label: 'Ask about Proton',
      href: 'mailto:support@scsys.io?subject=Proton',
    },
  },
  reaction: {
    name: 'Reaction',
    title: 'Collaboration across workspaces',
    lede: 'Work on a common project while each person keeps their own way of organizing it.',
    cta: {
      label: 'Ask about Reaction',
      href: 'mailto:support@scsys.io?subject=Reaction',
    },
  },
  facts: [
    { label: 'Company', value: 'Scattered-Systems, LLC' },
    { label: 'Founder', value: 'Joe McCain III' },
    { label: 'Product direction', value: 'Proton · Reaction' },
  ] satisfies Fact[],
  journal,
} as const;
export type Site = typeof SITE;
export default SITE;
