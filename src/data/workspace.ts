// Content of the workspace home page.
// The pressroom feed and the headroom statusline are real: scripts/collect-activity.mjs reads the
// projects' git history and writes activity.json. Run it before each build.
import activity from './activity.json';

const built = new Date(activity.generated).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

export type WsProject = { slug: string; icon: string; line: string };
export type FeedEntry = { time: string; kind: 'commit' | 'deploy'; repo: string; ref: string; message: string };
export type StatusSeg = { icon: string; label?: string; value: string; meter?: number; after?: string; tone?: string };


// The project panes below the first screen. Every line is backed by the project's README or code.
export type ProjectDetail = {
  slug: string; name: string; platform: string; body: string; stack: string[];
  image?: { src: string; w: number; h: number; alt: string }; video?: string; source?: string; live?: string; note?: string;
};

export const details: ProjectDetail[] = [
  { slug: 'stormwire', video: 'stormwire', name: 'StormWire', platform: 'web',
    body: 'Real-time severe weather tracking: NWS alerts, radar, lightning, power outages and storm reports on one interactive map, fed by a set of small ingest services.',
    stack: ['React 19', 'MapLibre GL', 'TanStack Query', 'Hono', 'PostGIS'],
    image: { src: '/work/stormwire-map.jpg', w: 1456, h: 822, alt: 'StormWire: a map of the United States with active weather alerts outlined, radar, a legend and a list of high wind warnings.' } },
  { slug: 'squelch', video: 'squelch', name: 'Squelch', platform: 'web · iOS',
    body: 'A local police and fire scanner in the browser and on iPhone. A Go daemon listens to the radio and transcribes each call as it comes in.',
    stack: ['Go', 'React', 'Swift'],
    image: { src: '/work/squelch-desktop.png', w: 1440, h: 900, alt: 'Squelch: the scanner page with transcribed police and fire calls, shown with its built-in demo data.' } },
  { slug: 'bosculpt', video: 'bosculpt', name: 'BoSculpt', platform: 'web',
    body: 'Twenty minutes, zero decisions. A living-room workout built around a nap window, a set of dumbbells and a yoga mat, with nothing to choose and nothing to hunt for.',
    stack: ['TypeScript', 'Cloudflare Workers', 'D1'], live: 'https://bosculpt.com',
    image: { src: '/work/bosculpt-share-card.jpg', w: 1200, h: 630, alt: 'BoSculpt share card.' } },
  { slug: 'bofare', video: 'bofare', name: 'BoFare', platform: 'web',
    body: 'Decide what to cook, then have the missing ingredients waiting on your Alexa shopping list before you leave the house. 14,451 recipes, filtered by time, cost and what you avoid.',
    stack: ['React', 'Hono', 'Postgres', 'Alexa'],
    image: { src: '/work/bofare-tonight.png', w: 1440, h: 900, alt: 'BoFare: the What’s for dinner page with meal and time filters.' } },
  { slug: 'guildhall', video: 'guildhall', name: 'guildhall', platform: 'terminal · phone',
    body: 'Every live Claude Code session as a character in a pixel office: working ones at their desks, blocked ones holding a placard. In your terminal and on your phone, with no hooks or settings to install.',
    stack: ['TypeScript', 'Node 20'], source: 'https://github.com/anthonybo/guildhall',
    image: { src: '/work/guildhall-web-room.jpg', w: 1508, h: 812, alt: 'guildhall: named desks in a pixel office, with sessions marked as working, waiting or parked.' } },
  { slug: 'barrage', video: 'barrage', name: 'Barrage', platform: 'web',
    body: 'A live globe and terminal feed of cyber attacks, DDoS activity, internet outages and ransomware claims, pulled from free public sources. An AI analyst named Picket explains in plain language what it all adds up to. Every event on screen is real.',
    stack: ['React', 'Three.js', 'Express', 'Postgres'],
    image: { src: '/demos/barrage.jpg', w: 1280, h: 800, alt: 'Barrage: a dark globe with attack arcs, a live event feed and the Picket analyst panel.' } },
  { slug: 'hearsay', video: 'hearsay', name: 'Hearsay', platform: 'web · radio',
    body: 'A local console for one Meshtastic radio. It logs every packet the radio hears to Postgres, draws each one as an arc over a 3D relief of the area, and sends and receives messages. Nothing at run time needs the internet.',
    stack: ['React', 'Three.js', 'FastAPI', 'Postgres', 'Meshtastic'],
    image: { src: '/demos/hearsay.jpg', w: 1280, h: 800, alt: 'Hearsay: radio packets drawn as arcs over a 3D terrain relief, beside a live list of heard messages.' } },
  { slug: 'pressroom', name: 'pressroom', platform: 'terminal',
    body: 'Every commit, push, workflow run and Cloudflare deploy across your git repositories, live, in one terminal timeline. Point it at a folder and it finds every repository underneath.',
    stack: ['TypeScript', 'Ink'], source: 'https://github.com/anthonybo/pressroom',
    image: { src: '/work/pressroom.svg', w: 910, h: 454, alt: 'pressroom: a terminal timeline of commits, pushes and deploys across five repositories.' } },
  { slug: 'headroom', name: 'headroom', platform: 'terminal',
    body: 'A single-binary statusline for Claude Code: model, effort, context window, today’s spend and how close you are to your rate limits. 5.9 ms per render, 460 KB.',
    stack: ['Rust'], source: 'https://github.com/anthonybo/headroom',
    image: { src: '/work/headroom-bar.svg', w: 1506, h: 50, alt: 'headroom statusline: model, effort, context meter, spend and rate-limit bars.' } },
];

export const workspace = {
  projects: [
    { slug: 'stormwire', icon: 'cloud-lightning', line: 'Real-time severe weather map.' },
    { slug: 'squelch', icon: 'radio', line: 'Police and fire scanner with transcribed calls.' },
    { slug: 'bosculpt', icon: 'dumbbell', line: 'Twenty-minute workout app.' },
    { slug: 'bofare', icon: 'utensils', line: 'Recipe picker that sends a shopping list to Alexa.' },
    { slug: 'guildhall', icon: 'castle', line: 'Open-source pixel office in the terminal.' },
    { slug: 'pressroom', icon: 'layers', line: 'Live timeline of commits and deploys.' },
    { slug: 'headroom', icon: 'terminal', line: 'Terminal statusline.' },
  ] satisfies WsProject[],

  feed: activity.feed as FeedEntry[],

  status: [
    { icon: 'layers', label: 'PROJECTS HERE', value: String(details.length), tone: 'lime' },
    { icon: 'github-fill', label: 'OPEN SOURCE', value: String(details.filter((d) => d.source).length), tone: 'cyan' },
    { icon: 'commit', label: 'COMMITS', value: String(activity.commits30), after: 'in the last 30 days', tone: 'yellow' },
    { icon: 'branch', value: 'main', tone: 'violet' },
    { icon: 'none', label: 'UPDATED', value: built },
  ] satisfies StatusSeg[],
};
