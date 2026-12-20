import ContentShell from '../content-shell';
import { serviceCatalog, company } from '../../lib/site-content';
import { pageMetadata } from '../../lib/seo';
import { serviceDetails } from '../../lib/service-details';

export const metadata = pageMetadata('Technology & Digital Growth Services in Ethiopia', 'Explore Hyaw’s SEO, GEO, AEO, software development, business automation and managed technology services in Addis Ababa, Ethiopia.', '/services/');
export default function ServicesPage() {
  return <ContentShell>
    <div className="hyaw-content-intro"><div className="hyaw-kicker">Our capabilities · Ethiopia</div><h1>Technology and digital growth services.</h1><p>{company.description}</p></div>
    <section aria-labelledby="services-title"><h2 id="services-title">Four ways we help businesses</h2><div className="hyaw-content-grid">
      {serviceCatalog.map(service => <article className="hyaw-content-card" key={service.slug}><h3>{service.name}</h3><p>{service.summary}</p><a href={`/services/${service.slug}/`}>Explore {service.name}</a></article>)}
    </div></section>
    <section><h2>Choose a starting point</h2><div className="hyaw-content-grid"><article className="hyaw-content-card"><h3>Build a digital product</h3><p>For businesses launching or replacing a website, mobile app or internal system.</p><a href="/services/software-development/">Explore software development</a></article><article className="hyaw-content-card"><h3>Reduce manual operations</h3><p>For teams with repetitive tasks, disconnected systems or reporting bottlenecks.</p><a href="/services/business-automation-ai/">Explore automation and AI</a></article><article className="hyaw-content-card"><h3>Maintain reliable systems</h3><p>For businesses needing ongoing hosting, maintenance and technical support.</p><a href="/services/managed-technology/">Explore managed technology</a></article><article className="hyaw-content-card"><h3>Reach more customers</h3><p>For businesses improving search and AI discoverability.</p><a href="/services/digital-visibility-growth/">Explore digital growth</a></article></div></section>
    {serviceCatalog.map(group => <section key={group.slug}><h2>{group.name}: specialized services</h2><div className="hyaw-content-grid">{serviceDetails.filter(item => item.parent === group.slug).map(item => <article className="hyaw-content-card" key={item.slug}><h3>{item.name}</h3><p>{item.summary}</p><a href={`/services/${item.parent}/${item.slug}/`}>Explore {item.name}</a></article>)}</div></section>)}
    <section><h2>Solutions by industry</h2><a className="hyaw-inline-link" href="/industries/">Explore industry solutions</a></section>
    <section className="hyaw-content-cta"><h2>Discuss your requirements</h2><a href="/#contact">Start a conversation with Hyaw</a></section>
  </ContentShell>;
}
