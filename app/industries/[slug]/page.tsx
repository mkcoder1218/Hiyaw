import { notFound } from 'next/navigation';
import ContentShell from '../../content-shell';
import { company } from '../../../lib/site-content';
import { industries } from '../../../lib/industry-content';
import { serviceDetails } from '../../../lib/service-details';
import { jsonLd, pageMetadata } from '../../../lib/seo';
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return industries.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const industry = industries.find(item => item.slug === slug);
  return industry ? pageMetadata(industry.title, industry.summary, `/industries/${slug}/`) : {};
}
export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const industry = industries.find(item => item.slug === slug);
  if (!industry) notFound();
  const related = serviceDetails.filter(item => (industry.services as readonly string[]).includes(item.slug));
  const url = company.url + '/industries/' + slug + '/';
  const breadcrumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: company.url + '/' }, { '@type': 'ListItem', position: 2, name: 'Industries', item: company.url + '/industries/' }, { '@type': 'ListItem', position: 3, name: industry.name, item: url }] };
  return <ContentShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs) }} />
    <div className="hyaw-content-intro"><nav className="hyaw-breadcrumbs" aria-label="Breadcrumb"><a href="/industries/">All industries</a></nav><div className="hyaw-kicker">Industry solutions · Ethiopia</div><h1>{industry.title}</h1><p>{industry.intro}</p></div>
    <section><h2>Business needs and possible solutions</h2><div className="hyaw-content-grid">{industry.problems.map(([name, description]) => <article className="hyaw-content-card" key={name}><h3>{name}</h3><p>{description}</p></article>)}</div></section>
    <section><h2>Relevant Hyaw services</h2><div className="hyaw-content-grid">{related.map(service => <article className="hyaw-content-card" key={service.slug}><h3>{service.name}</h3><p>{service.summary}</p><a href={`/services/${service.parent}/${service.slug}/`}>Explore {service.name}</a></article>)}</div></section>
    <section><h2>Frequently asked questions</h2>{industry.faq.map(([question, answer]) => <article className="hyaw-content-faq" key={question}><h3>{question}</h3><p>{answer}</p></article>)}</section>
    <section className="hyaw-content-cta"><h2>Discuss your requirements</h2><p>Tell us what your business needs to improve.</p><a href={`mailto:${company.email}?subject=${encodeURIComponent(industry.name + ' inquiry')}`}>Contact Hyaw</a></section>
  </ContentShell>;
}
