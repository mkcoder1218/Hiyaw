import App from '../App';
import { company } from '../lib/site-content';
import { pageMetadata, jsonLd } from '../lib/seo';

export const metadata = pageMetadata('Software Development, Digital Growth, AI & IT Services in Ethiopia', company.description, '/');
export default function HomePage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
      '@context': 'https://schema.org', '@type': 'WebSite', '@id': company.url + '/#website',
      name: company.name, url: company.url + '/', publisher: { '@id': company.url + '/#organization' },
    }) }} />
    <App />
  </>;
}
