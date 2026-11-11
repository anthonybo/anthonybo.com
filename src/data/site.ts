// Shared facts for every page. Each one is backed by the resume or a repository.
export const person = {
  name: 'Anthony Bocchino',
  role: 'Senior Front-End Engineer',
  location: 'Prescott, AZ',
  headline: 'Anthony Bocchino builds the apps on your television.',
  summary:
    'Seven years of front-end engineering, five on streaming apps for Samsung, LG and Vizio TVs.',
  email: 'anthonybo.dev@gmail.com',
  resume: '/Anthony_Bocchino_Resume.pdf',
  github: 'https://github.com/anthonybo',
  linkedin: 'https://www.linkedin.com/in/anthonybo/',
};

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Resume', href: person.resume },
  { label: 'Contact', href: '#contact' },
];

export const experience = [
  {
    company: 'LiveOne',
    title: 'Senior Software Engineer, Front-End',
    years: '2021 to present',
    summary:
      'Leads the React migration of LiveOne.com, owns the Web SDK behind the Samsung, LG and Vizio TV apps, and built its video ad system.',
  },
  {
    company: 'Parcel Pending',
    title: 'Software Engineer',
    years: '2019 to 2021',
    summary: 'Built package locker kiosk software in Node.js and Angular and maintained the resident mobile app.',
  },
];

export type Project = {
  slug: string;
  name: string;
  line: string;
  platform: 'Terminal' | 'Web' | 'TV' | 'Desktop';
  stack: string[];
  source?: string; // public repository, when there is one
  live?: string; // public URL, when there is one
  image?: string; // real capture under /public/work, when one exists
};

export const projects: Project[] = [
  {
    slug: 'guildhall',
    name: 'guildhall',
    line: 'Every live coding session as a pixel office, in your terminal.',
    platform: 'Terminal',
    stack: ['TypeScript', 'Ink'],
    source: 'https://github.com/anthonybo/guildhall',
    image: '/work/guildhall-room.gif',
  },
  {
    slug: 'pressroom',
    name: 'pressroom',
    line: 'A live timeline of every commit, push and deploy across your repositories.',
    platform: 'Terminal',
    stack: ['TypeScript'],
    source: 'https://github.com/anthonybo/pressroom',
  },
  {
    slug: 'stormwire',
    name: 'StormWire',
    line: 'Real-time severe weather map: alerts, radar, lightning and outages.',
    platform: 'Web',
    stack: ['React', 'MapLibre', 'Hono', 'PostGIS'],
  },
  {
    slug: 'bosculpt',
    name: 'BoSculpt',
    line: 'A twenty-minute living-room workout with zero decisions.',
    platform: 'Web',
    stack: ['TypeScript', 'Cloudflare Workers', 'D1'],
    live: 'https://bosculpt.com',
    image: '/work/bosculpt-share-card.jpg',
  },
  {
    slug: 'squelch',
    name: 'Squelch',
    line: 'A police and fire scanner in the browser, fed by a radio dongle.',
    platform: 'Web',
    stack: ['Go', 'RTL-SDR'],
    image: '/work/squelch-desktop.png',
  },
  {
    slug: 'bofare',
    name: 'BoFare',
    line: 'Pick tonight\'s dinner, then send the shopping list to Alexa.',
    platform: 'Web',
    stack: ['TypeScript'],
  },
];
