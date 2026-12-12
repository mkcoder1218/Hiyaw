import { notFound } from 'next/navigation';
import ContentShell from '../../content-shell';
import { company, serviceCatalog } from '../../../lib/site-content';
import { jsonLd, pageMetadata } from '../../../lib/seo';
import { serviceDetails } from '../../../lib/service-details';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return serviceCatalog.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = serviceCatalog.find(item => item.slug === slug);
  if (!service) return {};
  return pageMetadata(service.title, service.summary, `/services/${slug}/`);
}
export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = serviceCatalog.find(item => item.slug === slug);
  if (!service) notFound();
  const url = company.url + '/services/' + slug + '/';
  const schema = { '@context': 'https://schema.org', '@type': 'Service', '@id': url + '#service', name: service.name, serviceType: service.name, description: service.summary, url, provider: { '@id': company.url + '/#organization' }, areaServed: { '@type': 'Country', name: 'Ethiopia' } };
  const breadcrumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: company.url + '/' }, { '@type': 'ListItem', position: 2, name: 'Services', item: company.url + '/services/' }, { '@type': 'ListItem', position: 3, name: service.name, item: url }] };
  return <ContentShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd([schema, breadcrumbs]) }} />
    <div className="hyaw-content-intro"><a className="hyaw-inline-link" href="/services/">All services</a><h1>{service.title}</h1><p>{service.intro}</p></div>
    <section><h2>Specialized services</h2><div className="hyaw-content-grid">{serviceDetails.filter(item => item.parent === slug).map(item => <article className="hyaw-content-card" key={item.slug}><h3>{item.name}</h3><p>{item.summary}</p><a href={`/services/${slug}/${item.slug}/`}>Explore {item.name}</a></article>)}</div></section>
    <section><h2>What we deliver</h2><div className="hyaw-content-grid">{service.deliverables.map(([name, description]) => <article className="hyaw-content-card" key={name}><h3>{name}</h3><p>{description}</p></article>)}</div></section>
    <section><h2>Who this service is for</h2><p>{service.audience}</p></section>
    <section><h2>Frequently asked questions</h2>{service.faq.map(([question, answer]) => <article className="hyaw-content-faq" key={question}><h3>{question}</h3><p>{answer}</p></article>)}</section>
    <section><h2>Related services</h2><div className="hyaw-content-grid">{serviceCatalog.filter(item => item.slug !== slug).map(item => <article className="hyaw-content-card" key={item.slug}><h3>{item.name}</h3><p>{item.summary}</p><a href={`/services/${item.slug}/`}>Learn more</a></article>)}</div></section>
    <section className="hyaw-content-cta"><h2>Talk to Hyaw</h2><p>Tell us about your business goals and current challenges. We'll discuss a suitable scope.</p><a href={`mailto:${company.email}`}>Contact Hyaw</a></section>
  </ContentShell>;
}
