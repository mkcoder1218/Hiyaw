import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile);
const { candidates } = JSON.parse(await readFile('research/software-development-2027/candidates.json', 'utf8'));
const targets = candidates.filter(c => c.website && ['official-site-service-and-location-observed','company-profile-service-and-location-observed'].includes(c.status));
const results = [];
await mkdir('research-audit-output', { recursive: true });
for (const c of targets) {
 for (let attempt = 1; attempt <= 3; attempt++) {
  const row = { name: c.name, url: c.website, testedAt: new Date().toISOString(), strategy: 'mobile', attempt };
  try {
    const rawPath = 'research-audit-output/raw-' + results.length + '.json';
    await run('lighthouse', [c.website, '--output=json', '--output-path=' + rawPath, '--chrome-flags=--headless --disable-dev-shm-usage --no-sandbox', '--only-categories=performance,accessibility,best-practices,seo', '--quiet'], { timeout: 180000, maxBuffer: 4 * 1024 * 1024 });
    const l = JSON.parse(await readFile(rawPath, 'utf8'));
    if (!l || l.runtimeError) throw new Error(l?.runtimeError?.code || 'Missing Lighthouse result');
    const scores = Object.fromEntries(['performance','accessibility','best-practices','seo'].map(k => [k, typeof l.categories?.[k]?.score === 'number' ? Math.round(l.categories[k].score * 100) : null]));
    if (Object.values(scores).some(v => v === null)) throw new Error('Incomplete Lighthouse scores');
    Object.assign(row, { status: 'completed', finalUrl: l.finalDisplayedUrl || l.finalUrl, lighthouseVersion: l.lighthouseVersion, ...scores, lcpMs: l.audits?.['largest-contentful-paint']?.numericValue ?? null, cls: l.audits?.['cumulative-layout-shift']?.numericValue ?? null, tbtMs: l.audits?.['total-blocking-time']?.numericValue ?? null });
  } catch (error) { Object.assign(row, { status: 'failed', error: String(error.message).slice(0, 1000) }); }
  results.push(row);
  console.log(JSON.stringify(row));
 }
}
await writeFile('research-audit-output/results.json', JSON.stringify(results, null, 2));
const columns = ['attempt','name','url','testedAt','strategy','status','performance','accessibility','best-practices','seo','lcpMs','cls','tbtMs','error'];
const csv = v => '"' + String(v ?? '').replaceAll('"','""') + '"';
await writeFile('research-audit-output/results.csv', [columns.join(','), ...results.map(r => columns.map(k => csv(r[k])).join(','))].join('\n') + '\n');
const metrics = ['performance','accessibility','best-practices','seo','lcpMs','cls','tbtMs'];
const median = values => { const a = values.filter(Number.isFinite).sort((a,b)=>a-b); return a.length ? (a[Math.floor((a.length-1)/2)] + a[Math.floor(a.length/2)])/2 : null; };
const summaries = targets.map(c => { const rows = results.filter(r=>r.name===c.name && r.status==='completed'); return {name:c.name,url:c.website,successfulRuns:rows.length,attemptedRuns:3,status:rows.length===3?'completed':rows.length?'partial':'failed',...Object.fromEntries(metrics.map(k=>[k,median(rows.map(r=>r[k]))]))}; });
await writeFile('research-audit-output/medians.json', JSON.stringify(summaries,null,2));
const completed = summaries.filter(r => r.successfulRuns===3).length;
if (process.env.GITHUB_STEP_SUMMARY) await writeFile(process.env.GITHUB_STEP_SUMMARY, '## Mobile Lighthouse audit\n\nThree successful runs: ' + completed + '/' + targets.length + '\n\n| Company | Performance | Accessibility | SEO | Status |\n|---|---:|---:|---:|---|\n' + summaries.map(r => '| ' + [r.name,r.performance ?? '—',r.accessibility ?? '—',r.seo ?? '—',r.status].join(' | ') + ' |').join('\n') + '\n', {flag:'a'});
if (!targets.length || completed !== targets.length) process.exitCode = 1;
