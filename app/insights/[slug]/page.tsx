import GoogleFavorites from '../../google-favorites';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ContentShell from '../../content-shell';
import { articles } from '../../../lib/insight-content';
import { serviceDetails } from '../../../lib/service-details';
import { company } from '../../../lib/site-content';
import { jsonLd, pageMetadata } from '../../../lib/seo';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return articles.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find(item => item.slug === slug);
  if (!article) return {};
  const meta = pageMetadata(article.title, article.description, `/insights/${slug}/`);
  return { ...meta, openGraph: { type: 'article', title: article.title, description: article.description, url: company.url + '/insights/' + slug + '/', siteName: company.name, publishedTime: '2026-12-12', authors: [company.url + '/about/'], section: article.category } };
}
export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find(item => item.slug === slug);
  if (!article) notFound();
  const url = company.url + '/insights/' + slug + '/';
  const related = articles.filter(item => (article.related as readonly string[]).includes(item.slug));
  const services = serviceDetails.filter(item => (article.services as readonly string[]).includes(item.slug));
  const body = [article.answer, ...article.sections.flatMap(([heading, paragraphs]) => [heading, ...paragraphs]), ...article.checklist].join(' ');
  const schema = [
    { '@context': 'https://schema.org', '@type': 'Article', '@id': url + '#article', headline: article.title, description: article.description, mainEntityOfPage: url, url, inLanguage: 'en', datePublished: '2026-12-12', author: { '@id': company.url + '/#organization' }, publisher: { '@id': company.url + '/#organization' }, articleSection: article.category, articleBody: body, citation: article.sources.map(([, href]) => href) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: company.url + '/' }, { '@type': 'ListItem', position: 2, name: 'Knowledge center', item: company.url + '/insights/' }, { '@type': 'ListItem', position: 3, name: article.title, item: url }] },
  ];
  return <ContentShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <article className="hyaw-guide">
      <header className="hyaw-content-intro"><nav className="hyaw-breadcrumbs" aria-label="Breadcrumb"><a href="/insights/">Knowledge center</a><span aria-hidden="true">/</span><span>{article.category}</span></nav><div className="hyaw-kicker">{article.category} · Hyaw Technologies</div><h1>{article.title}</h1><p className="hyaw-guide-byline">By <a href="/about/">Hyaw Technologies</a> · <time dateTime="2026-12-12">December 12, 2026</time></p><p className="hyaw-guide-answer">{article.answer}</p></header>
      <nav className="hyaw-guide-toc" aria-label="On this page"><h2>In this guide</h2><ol>{article.sections.map(([heading], index) => <li key={heading}><a href={`#section-${index+1}`}>{heading}</a></li>)}<li><a href="#checklist">Practical checklist</a></li><li><a href="#references">References</a></li></ol></nav>
      {article.sections.map(([heading, paragraphs], index) => <section key={heading} id={`section-${index+1}`}><h2>{heading}</h2>{paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>)}
      <section id="checklist" className="hyaw-guide-checklist"><h2>Practical checklist</h2><ul>{article.checklist.map(item => <li key={item}>{item}</li>)}</ul></section>
      <section id="references"><h2>References and further reading</h2><ul className="hyaw-guide-references">{article.sources.map(([label, href]) => <li key={href}><a href={href} rel="noopener noreferrer">{label}</a></li>)}</ul></section>
      <GoogleFavorites />
    </article>
    <section><h2>Related guides</h2><div className="hyaw-content-grid">{related.map(item => <article className="hyaw-content-card" key={item.slug}><h3><a href={`/insights/${item.slug}/`}>{item.title}</a></h3><p>{item.description}</p></article>)}</div></section>
    <section><h2>Relevant Hyaw services</h2><div className="hyaw-content-grid">{services.map(item => <article className="hyaw-content-card" key={item.slug}><h3>{item.name}</h3><p>{item.summary}</p><a href={`/services/${item.parent}/${item.slug}/`}>Explore {item.name}</a></article>)}</div></section>
    <section className="hyaw-content-cta"><h2>Discuss your business goals</h2><p>Tell us what you want to improve and we can discuss a suitable scope.</p><a href={`mailto:${company.email}`}>Contact Hyaw</a></section>
  </ContentShell>;
}
