import { company } from '../../../lib/site-content';

export const dynamic = 'force-static';

export function GET() {
  const robots = [
    'User-agent: *',
    'Allow: /',
    'Content-Signal: ai-train=no, search=yes, ai-input=yes',
    '',
    'Sitemap: ' + company.url + '/sitemap.xml',
    'Host: ' + company.url,
    '',
  ].join('\n');

  return new Response(robots, {
    status: 200,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
