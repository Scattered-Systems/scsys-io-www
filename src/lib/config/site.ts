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
    'Scattered-Systems is building an ecosystem where you can shape your own digital workspace and collaborate across spaces people control.',
  hero: {
    lines: ['Digital spaces', 'you can shape.'],
    primary: { label: 'Explore the ecosystem', href: '/#ecosystem' },
    secondary: contact,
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
    title: 'Your own workspace. Room to work together.',
    lede: 'Our vision starts with two products. Proton is centered on your personal work. Reaction is centered on the people and organizations you work with.',
    projects: [
      {
        name: 'Proton',
        role: 'Personal workspace',
        description: 'A space for creating, reading, and organizing your work.',
        href: '/#proton',
      },
      {
        name: 'Reaction',
        role: 'Collaboration across workspaces',
        description:
          'A way to connect with others and coordinate work across the spaces each of you controls.',
        href: '/#reaction',
      },
    ],
  },
  proton: {
    name: 'Proton',
    title: 'A workspace for the way you work.',
    lede: 'Proton is our vision for a personal workspace where you can read, create, and pick up where you left off.',
    status: 'Product direction',
    goals: [
      {
        title: 'Read and create in one place',
        description:
          'Keep the material you’re reading close to the work you’re creating.',
      },
      {
        title: 'Pick up where you left off',
        description:
          'Keep projects and their supporting materials easy to find when you come back.',
      },
      {
        title: 'Make the space your own',
        description: 'Shape your workspace around the work you do.',
      },
    ],
    cta: {
      label: 'Ask about Proton',
      href: 'mailto:support@scsys.io?subject=Proton',
    },
  },
  reaction: {
    name: 'Reaction',
    title: 'Work together across workspaces.',
    lede: 'Reaction is our vision for collaboration across spaces people and organizations control. It’s designed around the relationships behind shared work, from finding people to work with to coordinating a project.',
    status: 'Product direction',
    cta: {
      label: 'Ask about Reaction',
      href: 'mailto:support@scsys.io?subject=Reaction',
    },
  },
  aboutTitle: 'More say in how you work online.',
  about: [
    'Scattered-Systems is an ecosystem and platform company founded by Joe McCain III. Our goal is to give people more control over the digital spaces where they work and more ways to work with others.',
    'That goal guides Proton, a personal workspace, and Reaction, a way to collaborate across independently controlled workspaces.',
  ],
  facts: [
    { label: 'Company', value: 'Scattered-Systems, LLC' },
    { label: 'Founder', value: 'Joe McCain III' },
    { label: 'Product direction', value: 'Proton · Reaction' },
  ] satisfies Fact[],
  contact: {
    title: 'Start a conversation.',
    description:
      'Tell us how you work today, or ask us about Proton, Reaction, or Scattered-Systems.',
  },
  journal,
} as const;
export type Site = typeof SITE;
export default SITE;
