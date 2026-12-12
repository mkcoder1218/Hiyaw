import ContentShell from '../content-shell';
import { company, serviceCatalog } from '../../lib/site-content';
import { pageMetadata } from '../../lib/seo';
export const metadata = pageMetadata('About Hyaw Technologies — Addis Ababa', company.description, '/about/');
export default function AboutPage() {
  return <ContentShell>
    <div className="hyaw-content-intro"><div className="hyaw-kicker">Addis Ababa · Ethiopia</div><h1>About Hyaw Technologies</h1><p>{company.description}</p><p>Our focus is helping businesses get discovered, grow and operate more efficiently through practical technology.</p></div>
    <section><h2>Our approach</h2><p>Understand the problem, define a clear scope, design the solution, implement it, validate the results and improve based on real feedback.</p><p>We aim to apply the services we offer to our own company, measure progress and communicate evidence rather than promise outcomes outside our control.</p></section>
    <section><h2>Our team</h2><div className="hyaw-content-grid"><article className="hyaw-content-card"><h3>Biruk Birhanu</h3><p>Co-founder · Business & Growth</p></article><article className="hyaw-content-card"><h3>Mikeyas Derje</h3><p>Co-founder · Product & Engineering</p></article></div></section>
    <section><h2>What we do</h2><div className="hyaw-content-grid">{serviceCatalog.map(service => <article className="hyaw-content-card" key={service.slug}><h3>{service.name}</h3><p>{service.summary}</p><a href={`/services/${service.slug}/`}>Explore service</a></article>)}</div></section>
    <section className="hyaw-content-cta"><h2>Contact Hyaw</h2><p>{company.location}</p><div className="hyaw-contact-links">{company.emails.map(email => <a key={email} href={`mailto:${email}`}>{email}</a>)}{company.phones.map(phone => <a key={phone.number} href={`tel:${phone.number}`}>{phone.display}</a>)}</div></section>
  </ContentShell>;
}
