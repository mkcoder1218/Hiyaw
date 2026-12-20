import { readFile, mkdir, writeFile } from 'node:fs/promises';
const { candidates } = JSON.parse(await readFile('research/software-development-2027/candidates.json', 'utf8'));
const targets = candidates.filter(c => c.website && c.status === 'official-site-service-and-location-observed');
const results = [];
await mkdir('research-audit-output', { recursive: true });
for (const c of targets) {
  const row = { name: c.name, url: c.website, testedAt: new Date().toISOString(), strategy: 'mobile' };
  try {
    const endpoint = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
    endpoint.searchParams.set('url', c.website);
    endpoint.searchParams.set('strategy', 'mobile');
    for (const category of ['performance','accessibility','best-practices','seo']) endpoint.searchParams.append('category', category);
    if (process.env.PAGESPEED_API_KEY) endpoint.searchParams.set('key', process.env.PAGESPEED_API_KEY);
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(180000) });
    if (!response.ok) throw new Error('PageSpeed HTTP ' + response.status);
    const data = await response.json();
    const l = data.lighthouseResult;
    if (!l || l.runtimeError) throw new Error(l?.runtimeError?.code || 'Missing Lighthouse result');
    const scores = Object.fromEntries(['performance','accessibility','best-practices','seo'].map(k => [k, typeof l.categories?.[k]?.score === 'number' ? Math.round(l.categories[k].score * 100) : null]));
    if (Object.values(scores).some(v => v === null)) throw new Error('Incomplete Lighthouse scores');
    Object.assign(row, { status: 'completed', finalUrl: l.finalDisplayedUrl || l.finalUrl, lighthouseVersion: l.lighthouseVersion, ...scores, lcpMs: l.audits?.['largest-contentful-paint']?.numericValue ?? null, cls: l.audits?.['cumulative-layout-shift']?.numericValue ?? null, tbtMs: l.audits?.['total-blocking-time']?.numericValue ?? null });
    await writeFile('research-audit-output/raw-' + results.length + '.json', JSON.stringify(data, null, 2));
  } catch (error) { Object.assign(row, { status: 'failed', error: error.message }); }
  results.push(row);
  console.log(JSON.stringify(row));
}
await writeFile('research-audit-output/results.json', JSON.stringify(results, null, 2));
const columns = ['name','url','testedAt','strategy','status','performance','accessibility','best-practices','seo','lcpMs','cls','tbtMs','error'];
const csv = v => '"' + String(v ?? '').replaceAll('"','""') + '"';
await writeFile('research-audit-output/results.csv', [columns.join(','), ...results.map(r => columns.map(k => csv(r[k])).join(','))].join('\n') + '\n');
const completed = results.filter(r => r.status === 'completed').length;
if (process.env.GITHUB_STEP_SUMMARY) await writeFile(process.env.GITHUB_STEP_SUMMARY, '## Mobile PageSpeed audit\n\nCompleted: ' + completed + '/' + targets.length + '\n\n| Company | Performance | Accessibility | SEO | Status |\n|---|---:|---:|---:|---|\n' + results.map(r => '| ' + [r.name,r.performance ?? '—',r.accessibility ?? '—',r.seo ?? '—',r.status].join(' | ') + ' |').join('\n') + '\n', {flag:'a'});
if (!targets.length || completed !== targets.length) process.exitCode = 1;
