// Shared facts for every page. Each one is backed by the resume or a repository.
export const person = {
  name: 'Anthony Bocchino',
  role: 'Senior Front-End Engineer',
  location: 'Prescott, AZ',
  // Wording follows the resume summary. Do not lead with TV work: it is one part of the job.
  headline: 'Senior Front-End Engineer',
  summary:
    'Seven years of front-end engineering, five building streaming media products in React and TypeScript at LiveOne.',
  detail:
    'Primary author of LiveOne\'s partner Web SDK and video ad system, and lead on its React migration.',
  email: 'anthonybo.dev@gmail.com',
  resume: '/Anthony_Bocchino_Resume.pdf',
  github: 'https://github.com/anthonybo',
  linkedin: 'https://www.linkedin.com/in/anthonybo/',
};

// Section order follows the owner's existing site: about, skills, experience, projects, contact.
export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: person.resume },
  { label: 'Contact', href: '#contact' },
];

// Contact form posts to the owner's own form service, as his client sites do.
// The form id is issued by that service; empty until one is provisioned.
export const contactForm = {
  endpoint: 'https://forms.bocchino.dev/v1/f/',
  formId: '',
};

// DRAFT for the owner to edit. Based on the About text of the 2019 site, brought up to date
// with the resume. Nothing here goes beyond those two sources.
export const about = [
  'I studied computer science at California State University, Chico, and started out in application support at Superlative, a web hosting company. Seeing how software gets built and kept running from that seat is what pulled me into development.',
  'Since 2019 I have worked as a front-end engineer: first on package locker kiosks and a resident mobile app at Parcel Pending, and since 2021 at LiveOne, a music and podcast streaming platform, where I lead the React migration of LiveOne.com and wrote the Web SDK its partner apps run on.',
  'Outside of work I build things for my own use and finish them. It started with tinkering on my own game servers, and these days it is terminal tools, a weather map, a workout app and a radio scanner.',
];

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'Sass', 'Java (JSP)', 'Python', 'Bash', 'SQL'] },
  { group: 'Frameworks and build', items: ['React', 'Redux Toolkit', 'MobX', 'MUI', 'Tailwind CSS', 'Node.js', 'Vite', 'Webpack', 'KnockoutJS'] },
  { group: 'Media and TV', items: ['hls.js', 'Video.js', 'Chromecast', 'WebRTC', 'PubNub', 'VAST', 'Google Ad Manager', 'Samsung Tizen', 'LG webOS', 'Vizio'] },
  { group: 'Testing and quality', items: ['Playwright', 'Jest', 'Vitest', 'React Testing Library', 'axe-core', 'WCAG 2.1', 'Sentry', 'Docker', 'Git'] },
];

// Highlights are shortened from the resume, in the resume's order of weight.
export const experience = [
  {
    company: 'LiveOne',
    about: 'Music and podcast streaming platform with video and live concerts',
    title: 'Senior Software Engineer, Front-End',
    years: '2021 to present',
    summary:
      'Leads the React migration of LiveOne.com, owns the Web SDK its partner and TV apps run on, and built its video ad system.',
    highlights: [
      'Lead the KnockoutJS-to-React migration of LiveOne.com, including a search rewrite, WCAG 2.1 fixes and Playwright end-to-end tests.',
      'Designed and own the LiveOne Web SDK: auth, audio and video playback, search and analytics in one JavaScript library built for partner reuse.',
      'Extended VAST and Google Ad Manager video ads on LiveOne.com and built the SDK\'s pluggable ad manager.',
      'Built the Costco member-linking portal as its primary developer, and an embeddable radio widget with a postMessage control API.',
      'Built Meet & Greet, a WebRTC platform for one-to-one fan and celebrity video calls, and a pay-per-view front end with live chat.',
      'Delivered video playback and remote handling for the LiveOne TV app on Samsung, LG and Vizio, tuned for low-end sets.',
    ],
  },
  {
    company: 'Parcel Pending',
    about: 'Smart package locker company',
    title: 'Software Engineer',
    years: '2019 to 2021',
    summary: 'Built package locker kiosk software in Node.js and Angular and maintained the resident mobile app.',
    highlights: [
      'Built package locker kiosk software in Node.js and Angular, with components shared across kiosk models.',
      'Maintained the Ionic and Cordova resident mobile app.',
      'Created custom kiosk flows for clients with special requirements.',
    ],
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
