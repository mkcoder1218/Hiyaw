import { notFound } from 'next/navigation';
import ContentShell from '../../../content-shell';
import { company, serviceCatalog } from '../../../../lib/site-content';
import { serviceDetails } from '../../../../lib/service-details';
import { industries } from '../../../../lib/industry-content';
import { articles } from '../../../../lib/insight-content';
import { jsonLd, pageMetadata } from '../../../../lib/seo';

type Props = { params: Promise<{ slug: string; detail: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return serviceDetails.map(item => ({ slug: item.parent, detail: item.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug, detail } = await params;
  const item = serviceDetails.find(service => service.parent === slug && service.slug === detail);
  return item ? pageMetadata(item.title, item.summary, `/services/${slug}/${detail}/`) : {};
}
export default async function DetailPage({ params }: Props) {
  const { slug, detail } = await params;
  const item = serviceDetails.find(service => service.parent === slug && service.slug === detail);
  const parent = serviceCatalog.find(service => service.slug === slug);
  if (!item || !parent) notFound();
  const path = `/services/${slug}/${detail}/`;
  const url = company.url + path;
  const related = serviceDetails.filter(service => service.parent === slug && service.slug !== detail);
  const relevantIndustries = industries.filter(industry => (industry.services as readonly string[]).includes(detail));
  const guides = articles.filter(article => (article.services as readonly string[]).includes(detail));
  const schema = [
    { '@context': 'https://schema.org', '@type': 'Service', '@id': url + '#service', name: item.name, serviceType: item.name, description: item.summary, url, provider: { '@id': company.url + '/#organization' }, areaServed: { '@type': 'Country', name: 'Ethiopia' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: company.url + '/' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: company.url + '/services/' },
      { '@type': 'ListItem', position: 3, name: parent.name, item: company.url + '/services/' + slug + '/' },
      { '@type': 'ListItem', position: 4, name: item.name, item: url },
    ] },
  ];
  return <ContentShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <div className="hyaw-content-intro">
      <nav className="hyaw-breadcrumbs" aria-label="Breadcrumb"><a href="/services/">Services</a><span aria-hidden="true">/</span><a href={`/services/${slug}/`}>{parent.name}</a></nav>
      <div className="hyaw-kicker">Hyaw Technologies · Addis Ababa, Ethiopia</div>
      <h1>{item.title}</h1><p>{item.intro}</p>
      <a className="hyaw-inline-link" href={`mailto:${company.email}?subject=${encodeURIComponent(item.name + ' inquiry')}`}>Discuss your requirements</a>
    </div>
    <section><h2>What we deliver</h2><div className="hyaw-content-grid">{item.deliverables.map(([name, description]) => <article className="hyaw-content-card" key={name}><h3>{name}</h3><p>{description}</p></article>)}</div></section>
    <section><h2>Who this service is for</h2><p>{item.audience}</p></section>
    <section><h2>Frequently asked questions</h2>{item.faq.map(([question, answer]) => <article className="hyaw-content-faq" key={question}><h3>{question}</h3><p>{answer}</p></article>)}</section>
    {relevantIndustries.length > 0 && <section><h2>Industry solutions</h2><div className="hyaw-content-grid">{relevantIndustries.map(industry => <article className="hyaw-content-card" key={industry.slug}><h3>{industry.name}</h3><p>{industry.summary}</p><a href={`/industries/${industry.slug}/`}>Explore {industry.name} solutions</a></article>)}</div></section>}
    <section><h2>Related services</h2><div className="hyaw-content-grid">{related.map(service => <article className="hyaw-content-card" key={service.slug}><h3>{service.name}</h3><p>{service.summary}</p><a href={`/services/${service.parent}/${service.slug}/`}>Explore {service.name}</a></article>)}</div></section>
    {guides.length > 0 && <section><h2>Helpful guides</h2><div className="hyaw-content-grid">{guides.map(guide => <article className="hyaw-content-card" key={guide.slug}><h3><a href={`/insights/${guide.slug}/`}>{guide.title}</a></h3><p>{guide.description}</p></article>)}</div></section>}
    <section className="hyaw-content-cta"><h2>Talk to Hyaw</h2><p>Share your business goals and current challenges so we can define a suitable scope.</p><a href={`mailto:${company.email}?subject=${encodeURIComponent(item.name + ' inquiry')}`}>Contact Hyaw</a></section>
  </ContentShell>;
}
