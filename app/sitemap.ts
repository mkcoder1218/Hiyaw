import type { MetadataRoute } from 'next';
import { company, serviceCatalog } from '../lib/site-content';
import { serviceDetails } from '../lib/service-details';
import { industries } from '../lib/industry-content';
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/services/', '/about/', '/faq/', '/industries/',
    ...serviceCatalog.map(service => `/services/${service.slug}/`),
    ...serviceDetails.map(service => `/services/${service.parent}/${service.slug}/`),
    ...industries.map(industry => `/industries/${industry.slug}/`)];
  return [...new Set(paths)].map(path => ({ url: company.url + path }));
}
