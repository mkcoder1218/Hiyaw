import ContentShell from '../content-shell';
import { industries } from '../../lib/industry-content';
import { pageMetadata } from '../../lib/seo';
export const metadata = pageMetadata('Industry Technology & Digital Growth Solutions in Ethiopia', 'Explore digital visibility, software and automation solutions for real estate, tourism, healthcare, event and BPO businesses in Ethiopia.', '/industries/');
export default function IndustriesPage() {
  return <ContentShell><div className="hyaw-content-intro"><div className="hyaw-kicker">Industries · Ethiopia</div><h1>Technology for your industry.</h1><p>Explore how Hyaw approaches digital discovery, customer journeys and operational needs in different industries.</p></div>
    <section><h2>Industries we serve</h2><div className="hyaw-content-grid">{industries.map(industry => <article className="hyaw-content-card" key={industry.slug}><h3>{industry.name}</h3><p>{industry.summary}</p><a href={`/industries/${industry.slug}/`}>Explore {industry.name} solutions</a></article>)}</div></section>
    <section className="hyaw-content-cta"><h2>Discuss your business</h2><a href="/#contact">Contact Hyaw</a></section>
  </ContentShell>;
}
