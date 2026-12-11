import type { MetadataRoute } from 'next';
import { company, serviceCatalog } from '../lib/site-content';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/services/', '/about/', '/faq/', ...serviceCatalog.map(service => `/services/${service.slug}/`)].map(path => ({ url: company.url + path }));
}
