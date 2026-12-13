import { company, serviceCatalog } from '../../../lib/site-content';

export const dynamic = 'force-static';

export function GET() {
  return Response.json({
    name: company.name,
    website: company.url,
    location: company.location,
    description: company.description,
    services: serviceCatalog.map(({ slug, name, summary }) => ({
      name,
      summary,
      url: company.url + '/services/' + slug + '/',
    })),
  });
}
