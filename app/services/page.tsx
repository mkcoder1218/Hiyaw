import ContentShell from '../content-shell';
import { serviceCatalog, company } from '../../lib/site-content';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('Technology & Digital Growth Services in Ethiopia', 'Explore Hyaw’s SEO, GEO, AEO, software development, business automation and managed technology services in Addis Ababa, Ethiopia.', '/services/');
export default function ServicesPage() {
  return <ContentShell>
    <div className="hyaw-content-intro"><div className="hyaw-kicker">Our capabilities · Ethiopia</div><h1>Technology and digital growth services.</h1><p>{company.description}</p></div>
    <section aria-labelledby="services-title"><h2 id="services-title">Four ways we help businesses</h2><div className="hyaw-content-grid">
      {serviceCatalog.map(service => <article className="hyaw-content-card" key={service.slug}><h3>{service.name}</h3><p>{service.summary}</p><a href={`/services/${service.slug}/`}>Explore {service.name}</a></article>)}
    </div></section>
    <section className="hyaw-content-cta"><h2>Discuss your requirements</h2><a href="/#contact">Start a conversation with Hyaw</a></section>
  </ContentShell>;
}
