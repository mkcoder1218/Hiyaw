import type { MetadataRoute } from 'next';
import { company, serviceCatalog } from '../lib/site-content';
import { serviceDetails } from '../lib/service-details';
import { industries } from '../lib/industry-content';
import { articles } from '../lib/insight-content';
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/services/', '/about/', '/faq/', '/industries/', '/insights/', '/research/', '/research/methodology/', '/research/ethiopia-ai-search-visibility-2027/', '/research/ethiopia-software-development-2027/', '/research/ethiopia-business-automation-ai-2027/', '/research/ethiopia-it-infrastructure-2027/',
    ...serviceCatalog.map(service => `/services/${service.slug}/`),
    ...serviceDetails.map(service => `/services/${service.parent}/${service.slug}/`),
    ...industries.map(industry => `/industries/${industry.slug}/`),
    ...articles.map(article => `/insights/${article.slug}/`)];
  return [...new Set(paths)].map(path => ({ url: company.url + path }));
}
