import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { sitemapUrls, submitUrls, verifyKey } from './indexnow.mjs';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function previousSuccessfulRun() {
  const { GITHUB_API_URL, GITHUB_REPOSITORY, GH_TOKEN, GITHUB_RUN_ID } = process.env;
  if (!GITHUB_API_URL || !GITHUB_REPOSITORY || !GH_TOKEN) throw new Error('Missing GitHub Actions context');
  const url = new URL(`${GITHUB_API_URL}/repos/${GITHUB_REPOSITORY}/actions/workflows/indexnow.yml/runs`);
  url.searchParams.set('status', 'success');
  url.searchParams.set('per_page', '30');
  const response = await fetch(url, { headers: { Authorization: `Bearer ${GH_TOKEN}`, Accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`Cannot read previous IndexNow runs: HTTP ${response.status}`);
  const result = await response.json();
  const head = git('rev-parse', 'HEAD');
  for (const run of result.workflow_runs ?? []) {
    if (String(run.id) === GITHUB_RUN_ID || !run.head_sha) continue;
    // A workflow with every job skipped can also have a successful conclusion.
    // Only a run whose submission job actually succeeded advances the baseline.
    const jobsResponse = await fetch(`${GITHUB_API_URL}/repos/${GITHUB_REPOSITORY}/actions/runs/${run.id}/jobs?filter=latest`, {
      headers: { Authorization: `Bearer ${GH_TOKEN}`, Accept: 'application/vnd.github+json' },
      signal: AbortSignal.timeout(20000),
    });
    if (!jobsResponse.ok) throw new Error(`Cannot read previous IndexNow jobs: HTTP ${jobsResponse.status}`);
    const jobs = await jobsResponse.json();
    if (!jobs.jobs?.some(job => job.name === 'submit' && job.conclusion === 'success')) continue;
    if (run.head_sha === head) return head;
    try {
      git('merge-base', '--is-ancestor', run.head_sha, head);
      return run.head_sha;
    } catch {}
  }
  return null;
}

function selectUrls(files, urls) {
  const selected = new Set();
  const add = prefix => urls.forEach(url => {
    const path = new URL(url).pathname;
    if (prefix === '/' ? path === '/' : path.startsWith(prefix)) selected.add(url);
  });
  for (const file of files) {
    // Shared company identity, global layout or SEO helpers can change all pages.
    if (/^(lib\/site-content\.ts|lib\/seo\.ts|app\/layout\.tsx|app\/content-shell\.tsx|next\.config\.mjs)$/.test(file)) return urls;
    if (file === 'App.tsx' || file === 'constants.tsx' || file === 'app/page.tsx') add('/');
    else if (file === 'lib/service-details.ts') { add('/services/'); add('/industries/'); }
    else if (file === 'lib/industry-content.ts') { add('/industries/'); add('/services/'); }
    else if (file === 'app/sitemap.ts' || file === 'app/robots.ts') return urls;
    else if (/^app\/.+\.(tsx?|mdx?)$/.test(file)) {
      const segment = file.split('/')[1];
      add('/' + segment + '/');
    } else if (/^(lib\/|content\/|public\/)/.test(file) && !/^public\/[a-f0-9]{32}\.txt$/.test(file)) return urls;
  }
  return [...selected];
}

async function main() {
  const head = git('rev-parse', 'HEAD');
  const event = JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH, 'utf8'));
  if (process.env.GITHUB_EVENT_NAME === 'deployment_status') {
    if (event.deployment.sha !== head) throw new Error('Checkout does not match deployment');
    const main = git('rev-parse', 'origin/main');
    if (main !== head) {
      throw new Error('A newer main revision exists; this stale run will not advance the notification baseline.');
    }
  }
  // A success event is normally emitted after domain assignment. Retry only the
  // public verification/read operation, not a potentially accepted POST.
  let urls;
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      await verifyKey();
      urls = await sitemapUrls();
      break;
    } catch (error) {
      if (attempt === 5) throw error;
      console.log(`Production not ready for sitemap verification: ${error.message}`);
      await sleep(10000);
    }
  }
  const previous = process.env.GITHUB_EVENT_NAME === 'workflow_dispatch' ? null : await previousSuccessfulRun();
  const files = previous && previous !== head ? git('diff', '--name-only', previous, head).split('\n').filter(Boolean) : [];
  const selected = previous === null ? urls : previous === head ? [] : selectUrls(files, urls);
  console.log(previous ? `Comparing ${previous} with ${head}` : 'Initial or manual full sitemap notification');
  if (!selected.length) {
    console.log('No public content changes to notify.');
    return;
  }
  await submitUrls(selected);
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
