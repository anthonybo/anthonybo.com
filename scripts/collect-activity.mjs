// Collects real activity for the home page's pressroom pane and headroom statusline.
// One row per project: its latest commit. Reads local git history of the projects shown on the site and writes src/data/activity.json.
// Run before a build: node scripts/collect-activity.mjs
import { execFileSync } from 'node:child_process';
import { existsSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const ROOT = join(homedir(), 'projects');
const REPOS = ['stormwire', 'squelch', 'bosculpt', 'bofare', 'guildhall', 'pressroom', 'headroom'];
const SEP = '\x1f';

const commits = [];
let last30 = 0;
for (const repo of REPOS) {
  const dir = join(ROOT, repo);
  if (!existsSync(join(dir, '.git'))) continue;
  const out = execFileSync('git', ['-C', dir, 'log', '-n', '400', `--format=%ct${SEP}%h${SEP}%s`], { encoding: 'utf8' });
  for (const line of out.trim().split('\n')) {
    const [ts, hash, subject] = line.split(SEP);
    if (!subject) continue;
    const t = Number(ts) * 1000;
    if (Date.now() - t < 30 * 864e5) last30++;
    commits.push({ t, repo, hash, subject });
  }
}
commits.sort((a, b) => b.t - a.t);

const short = (s) => (s.length > 52 ? s.slice(0, 51).trimEnd() + '…' : s);
const day = (t) => new Date(t).toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
const latest = REPOS.map((r) => commits.find((c) => c.repo === r)).filter(Boolean).sort((a, b) => b.t - a.t);
const feed = latest.map((c) => ({ time: day(c.t), kind: 'commit', repo: c.repo, ref: c.hash, message: short(c.subject) }));

const activity = { generated: new Date().toISOString(), feed, commits30: last30, repos: REPOS.length };
writeFileSync(new URL('../src/data/activity.json', import.meta.url), JSON.stringify(activity, null, 2) + '\n');
console.log(`wrote src/data/activity.json: ${feed.length} feed rows, ${last30} commits in 30 days`);
for (const f of feed) console.log(`  ${f.time}  ${f.repo.padEnd(10)} ${f.ref}  ${f.message}`);
