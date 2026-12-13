import { company } from '../../../lib/site-content';

export const dynamic = 'force-static';

export function GET() {
  return new Response(JSON.stringify({
    linkset: [{
      anchor: company.url + '/api/company/',
      'service-desc': [{ href: company.url + '/api/openapi.json', type: 'application/json' }],
      'service-doc': [{ href: company.url + '/api/docs/', type: 'text/html' }],
    }],
  }), {
    status: 200,
    headers: { 'Content-Type': 'application/linkset+json' },
  });
}
