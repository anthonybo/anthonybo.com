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
    'Built LiveOne\'s Web SDK and the video ads on its site and TV apps, and moved LiveOne.com to React.',
  email: 'anthonybo.dev@gmail.com',
  resume: '/Anthony_Bocchino_Resume.pdf',
  github: 'https://github.com/anthonybo',
  linkedin: 'https://www.linkedin.com/in/anthony-bocchino-b79316141/',
};

// Section order follows the owner's existing site: about, skills, experience, projects, contact.
export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: person.resume },
  { label: 'Contact', href: '#contact' },
];

// The contact form posts to the mail handler that already runs on this site's server (Apache + PHP,
// carried over from the old portfolio repo: mail_handler.php sends through Gmail SMTP to
// anthonybo.dev@gmail.com and answers with plain text). It only works when this build is deployed
// next to mail_handler.php, phpmailer/ and email_config.php on that server.
export const contactForm = {
  endpoint: '/mail_handler.php',
  okText: 'Message has been sent',
};

// DRAFT for the owner to edit. Based on the About text of the 2019 site, brought up to date
// with the resume. Nothing here goes beyond those two sources.
export const about = [
  'I studied computer science at California State University, Chico, and started out in application support at Superlative, a web hosting company. Seeing how software gets built and kept running from that seat is what pulled me into development.',
  'Since 2019 I have worked as a front-end engineer: first on package locker kiosks and a resident mobile app at Parcel Pending, and since 2021 at LiveOne, a music and podcast streaming platform, where I work on LiveOne.com, the TV apps and the Web SDK they run on.',
  'Outside of work I build things for my own use and finish them. It started with tinkering on my own game servers, and these days it is terminal tools, a weather map, a workout app and a radio scanner.',
];

export const skills = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'Sass', 'Java (JSP)', 'Python', 'Bash', 'SQL'] },
  { group: 'Frameworks and build', items: ['React', 'Redux Toolkit', 'MobX', 'MUI', 'Tailwind CSS', 'Node.js', 'Vite', 'Webpack', 'KnockoutJS'] },
  { group: 'Media and TV', items: ['hls.js', 'Video.js', 'Chromecast', 'WebRTC', 'PubNub', 'VAST', 'Google Ad Manager', 'Samsung Tizen', 'LG webOS', 'Vizio'] },
  { group: 'Testing and quality', items: ['Playwright', 'Jest', 'Vitest', 'React Testing Library', 'axe-core', 'WCAG 2.1', 'Sentry', 'Docker', 'Git'] },
];

// DRAFT for the owner to edit. Every fact is from the resume; the wording is plain on purpose:
// no "led" or "primary author" (the React migration was shared work).
export type Job = { company: string; about: string; title: string; years: string; groups: { name: string; items: string[] }[] };

export const experience: Job[] = [
  {
    company: 'LiveOne',
    about: 'Music and podcast streaming with video and live concerts, on the web, smart TVs and partner apps.',
    title: 'Senior Software Engineer, Front-End',
    years: 'Mar 2021 – present',
    groups: [
      { name: 'TV apps and the Web SDK', items: [
        'Built the LiveOne Web SDK, one JavaScript library for sign-in, audio and video playback, search and analytics. The Samsung, LG and Vizio TV apps run on it, and I wrote its partner docs and a React reference app for the Tesla in-car browser.',
        'Built video playback, remote control handling and Voice Guide support for the TV app (React 19, TypeScript, Vite).',
        'Fixed black screens on older TVs running Chrome 47 to 72, and got the app through Samsung store review on 2024 to 2026 models.',
        'Made the app hold up on low-end Vizio TVs with 1 GB of RAM: a Playwright and Docker harness to measure FPS and memory, then video quality tiers and a stall watchdog in the SDK.',
        'Brought video ads to TV with a pluggable ad manager in the SDK, including a Vizio provider.',
      ] },
      { name: 'LiveOne.com', items: [
        'Moved LiveOne.com from KnockoutJS to React, including a new search, a site-wide dark theme and Playwright and axe-core tests.',
        'Fixed accessibility across the site and login flow to WCAG 2.1: ARIA, focus handling and semantic markup in more than 25 files.',
        'Extended the VAST and Google Ad Manager video ads on LiveOne.com, which serve about 40,000 ads a month.',
        'Added Chromecast for audio and video, audiobooks and podcasts, and privacy features: account deletion, VCDPA opt-out and Global Privacy Control.',
      ] },
      { name: 'Built from scratch', items: [
        'The Costco member-linking portal (React 19, Redux Toolkit, MUI), plus upgrade, activation and onboarding flows for Hoopla, Walmart and Groove.',
        'Meet & Greet: one-to-one fan and celebrity video calls over WebRTC, with a waiting room, A/V check, guest queue, timed calls, recording and chat.',
        'The front end for the Social Gloves pay-per-view boxing event: fight card, purchase flow, merch and PubNub chat across rooms, with AWS Lambda behind the traffic spike.',
        'An embeddable radio widget other sites can drop in, with a postMessage control API, six themes and a test harness that checks audio keeps playing across page changes.',
      ] },
      { name: 'Day to day', items: [
        'Review front-end pull requests, including work from an outside agency, and write design docs that set the approach before new features.',
        'Fixed a production CPU spike the day it came in: a runaway regex in a Java request filter, replaced with plain string checks, unit tests and a one-line repro for QA.',
        'Build internal tools: a macOS app that puts the Samsung, LG and Vizio deploy tools from three repos in one window, a Vizio network inspector and live usage dashboards.',
      ] },
    ],
  },
  {
    company: 'Parcel Pending',
    about: 'Smart package lockers for apartment buildings.',
    title: 'Software Engineer',
    years: 'Jun 2019 – Mar 2021',
    groups: [
      { name: 'Kiosks and the resident app', items: [
        'Built package locker kiosk software in Node.js and Angular, with components shared across kiosk models running on CentOS hardware.',
        'Kept the Ionic and Cordova resident app running for roughly 100,000 people.',
        'Wrote tooling to switch kiosk environments by hardware type, and handled locker database changes with Knex alongside the web portal and API teams.',
        'Built custom kiosk flows and designs for clients that needed something special.',
      ] },
    ],
  },
];

export const earlier = [
  { what: 'LordsNetwork', role: 'Founder', years: '2013 – 2020', line: 'Ran a self-funded online game server network for seven years: servers, web store, forums and code review of third-party plugins.' },
  { what: 'Parapyxl', role: 'Software Engineering Intern', years: '2019', line: 'Built a React, Node.js and MySQL location app on my own, from Figma wireframes to deployment.' },
  { what: 'Superlative', role: 'Application Support', years: '2017 – 2018', line: 'Built and maintained real estate agent websites, handled DNS changes and trained clients over webinars.' },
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
