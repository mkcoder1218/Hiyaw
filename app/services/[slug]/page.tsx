import { notFound } from 'next/navigation';
import ContentShell from '../../content-shell';
import { company, serviceCatalog } from '../../../lib/site-content';
import { jsonLd, pageMetadata } from '../../../lib/seo';
import { serviceDetails } from '../../../lib/service-details';
import { insightPreviews } from '../../../lib/insight-preview';

const commercialOffers: Record<string, { problem: string; offers: string[][]; metrics: string }> = {
  "software-development": {
    "problem": "Disconnected spreadsheets, outdated websites and manual operations limit growth.",
    "offers": [
      [
        "Corporate website",
        "Responsive website, content structure, contact journeys and launch validation."
      ],
      [
        "Custom software and ERP",
        "Scoped modules, permissions, reporting, integrations and deployment."
      ],
      [
        "Mobile application",
        "Product discovery, mobile workflows, backend integration and release testing."
      ]
    ],
    "metrics": "Agreed acceptance tests, successful user workflows, performance and handover readiness."
  },
  "business-automation-ai": {
    "problem": "Repeated data entry, manual approvals and fragmented reporting consume staff time.",
    "offers": [
      [
        "Workflow assessment",
        "Map tasks, estimate current effort and identify suitable automation."
      ],
      [
        "Business process implementation",
        "Connect systems, automate approvals and reporting, and test failure handling."
      ],
      [
        "AI assistant pilot",
        "Define a bounded use case, authorized data access, human review and evaluation."
      ]
    ],
    "metrics": "Time per task, error rate, manual handoffs and agreed quality checks before and after rollout."
  },
  "managed-technology": {
    "problem": "Unplanned downtime, outdated dependencies and unclear support ownership create operational risk.",
    "offers": [
      [
        "Infrastructure assessment",
        "Review hosting, deployment, monitoring and backup arrangements with authorized access."
      ],
      [
        "Deployment and reliability project",
        "Configure agreed environments, monitoring and recovery procedures."
      ],
      [
        "Recurring technical care",
        "Defined maintenance, support hours, backup checks and reporting under an agreed service contract."
      ]
    ],
    "metrics": "Agreed availability indicators, incident response, backup restoration checks and maintenance completion."
  }
};

const visibilitySlug = 'digital-visibility-growth';
const visibilityMethods = [
  { name: 'SEO', title: 'Get found on Google', description: 'Make the right service pages crawlable, relevant and useful for customers actively searching for your business.', example: 'Website development company in Addis Ababa' },
  { name: 'GEO', title: 'Be discoverable in AI answers', description: 'Make your company identity, services and supporting evidence accessible to AI-assisted research, including ChatGPT and Gemini.', example: 'Which Ethiopian agencies offer SEO and GEO?' },
  { name: 'AEO', title: 'Answer customer questions', description: 'Publish clear, accurate answers about your services, costs, process and suitability so customers can make informed decisions.', example: 'How much does SEO cost in Ethiopia?' },
] as const;
const visibilityProcess = [
  ['Baseline audit', 'Review your important pages, search indexing, current AI answers and competing sources. Agree on representative customer queries.'],
  ['Technical foundations', 'Fix agreed crawl, canonical, internal linking, performance and structured data issues; submit appropriate discovery signals.'],
  ['Content and business identity', 'Align service pages, answers, contact information and business listings. Develop useful content around actual customer needs.'],
  ['Credibility and distribution', 'Identify relevant directories, genuine project evidence, customer feedback and independent coverage opportunities.'],
  ['Measure and improve', 'Repeat the baseline queries under comparable conditions, report changes and prioritize the next improvements.'],
] as const;
const visibilityMetrics = [
  ['Search visibility', 'Indexed priority pages, search impressions, clicks and relevant organic search queries.'],
  ['AI visibility', 'Mention and citation rates for agreed branded and unbranded questions, plus accuracy of retrieved business information.'],
  ['Business outcomes', 'Qualified inquiries and conversions where authorized analytics and tracking are available.'],
] as const;
const auditHref = `mailto:${company.email}?subject=${encodeURIComponent('SEO, GEO & AEO visibility audit inquiry')}&body=${encodeURIComponent('Hello Hyaw,\n\nI would like to discuss a visibility audit.\n\nBusiness name:\nWebsite URL:\nMain services and target customers:\nCurrent visibility challenges:\n')}`;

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
  const isVisibility = slug === visibilitySlug;
  const commercial = commercialOffers[slug];
  const inquiry = `mailto:${company.email}?subject=${encodeURIComponent(service.name + ' inquiry')}&body=${encodeURIComponent('Hello Hyaw,\n\nBusiness name:\nCurrent challenge:\nDesired outcome:\nTimeline:\nBudget range (optional):\n')}`;
  const url = company.url + '/services/' + slug + '/';
  const schema = { '@context': 'https://schema.org', '@type': 'Service', '@id': url + '#service', name: service.name, serviceType: isVisibility ? ['Search Engine Optimization (SEO)', 'Generative Engine Optimization (GEO)', 'Answer Engine Optimization (AEO)', 'Local SEO', 'SEO and AI visibility audits'] : service.name, description: service.summary, url, provider: { '@id': company.url + '/#organization' }, areaServed: { '@type': 'Country', name: 'Ethiopia' } };
  const breadcrumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: company.url + '/' }, { '@type': 'ListItem', position: 2, name: 'Services', item: company.url + '/services/' }, { '@type': 'ListItem', position: 3, name: service.name, item: url }] };
  return <ContentShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd([schema, breadcrumbs]) }} />
    <div className="hyaw-content-intro"><a className="hyaw-inline-link" href="/services/">All services</a><h1>{service.title}</h1><p>{service.intro}</p>{commercial && <div className="hyaw-visibility-actions"><a className="hyaw-visibility-primary" href={inquiry}>Discuss your requirements</a><a className="hyaw-inline-link" href="#engagement-options">Explore engagement options</a></div>}{isVisibility && <div className="hyaw-visibility-actions"><a className="hyaw-visibility-primary" href={auditHref}>Request a visibility audit</a><a className="hyaw-inline-link" href="#visibility-process">See our approach</a></div>}</div>
    {isVisibility && <section aria-labelledby="visibility-methods"><div className="hyaw-kicker">Three complementary disciplines</div><h2 id="visibility-methods">Get found on Google and AI search</h2><div className="hyaw-visibility-grid">{visibilityMethods.map(method => <article className="hyaw-content-card hyaw-visibility-method" key={method.name}><span className="hyaw-visibility-label">{method.name}</span><h3>{method.title}</h3><p>{method.description}</p><div className="hyaw-visibility-example"><small>Example customer query</small><p>{method.example}</p></div></article>)}</div></section>}
    {commercial && <section id="engagement-options"><h2>Business challenges and engagement options</h2><p>{commercial.problem}</p><div className="hyaw-content-grid">{commercial.offers.map(([name, description]) => <article className="hyaw-content-card" key={name}><h3>{name}</h3><p>{description}</p></article>)}</div><p>Pricing is quoted after discovery, based on scope, integrations, delivery requirements and ongoing support. No fixed price or service-level commitment is implied before agreement.</p><h3>How we measure delivery</h3><p>{commercial.metrics}</p><a className="hyaw-inline-link" href={inquiry}>Request a scoped proposal</a></section>}
    <section><h2>Specialized services</h2><div className="hyaw-content-grid">{serviceDetails.filter(item => item.parent === slug).map(item => <article className="hyaw-content-card" key={item.slug}><h3>{item.name}</h3><p>{item.summary}</p><a href={`/services/${slug}/${item.slug}/`}>Explore {item.name}</a></article>)}</div></section>
    <section><h2>What we deliver</h2><div className="hyaw-content-grid">{service.deliverables.map(([name, description]) => <article className="hyaw-content-card" key={name}><h3>{name}</h3><p>{description}</p></article>)}</div></section>
    {isVisibility && <>
      <section id="visibility-process" aria-labelledby="visibility-process-title"><div className="hyaw-kicker">Our methodology</div><h2 id="visibility-process-title">From baseline to measurable improvement</h2><p>Start with evidence, fix the most important gaps and measure progress. The scope and priorities are agreed with your business before implementation.</p><ol className="hyaw-visibility-process">{visibilityProcess.map(([name, description], index) => <li key={name}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><div><h3>{name}</h3><p>{description}</p></div></li>)}</ol></section>
      <section aria-labelledby="visibility-metrics"><h2 id="visibility-metrics">How we measure progress</h2><div className="hyaw-visibility-grid">{visibilityMetrics.map(([name, description]) => <article className="hyaw-content-card" key={name}><h3>{name}</h3><p>{description}</p></article>)}</div><p className="hyaw-visibility-note">Search and AI systems decide what they index, rank and recommend. We report observed outcomes and limitations, not guaranteed placement.</p></section>
      <section className="hyaw-content-cta" aria-labelledby="visibility-audit"><div className="hyaw-kicker">Start with an assessment</div><h2 id="visibility-audit">Find out what is limiting your visibility</h2><p>Share your website, main services and target audience. We can discuss an audit covering technical discoverability, current search and AI visibility, business information and a prioritized improvement plan. Implementation and ongoing support are scoped separately.</p><div className="hyaw-visibility-actions"><a className="hyaw-visibility-primary" href={auditHref}>Request an SEO & GEO audit</a><a href="/services/digital-visibility-growth/seo-geo-audit/">Explore audit deliverables</a></div></section>
      <section aria-labelledby="visibility-engagement"><h2 id="visibility-engagement">Choose the right engagement for your business</h2><div className="hyaw-visibility-grid"><article className="hyaw-content-card"><h3>Visibility audit</h3><p>Identify issues and opportunities with a defined assessment and action plan.</p></article><article className="hyaw-content-card"><h3>Implementation project</h3><p>Resolve agreed technical and content gaps within a defined project scope.</p></article><article className="hyaw-content-card"><h3>Ongoing optimization</h3><p>Monitor visibility, maintain business information, update content and pursue credible mentions where relevant.</p></article></div><p className="hyaw-visibility-note">Pricing is provided after scoping the work; no ongoing contract is required for a standalone project.</p></section>
    </>}
    <section><h2>Who this service is for</h2><p>{service.audience}</p>{isVisibility && <p><a className="hyaw-inline-link" href="/industries/">Explore industry-specific solutions</a></p>}</section>
    <section><h2>Frequently asked questions</h2>{service.faq.map(([question, answer]) => <article className="hyaw-content-faq" key={question}><h3>{question}</h3><p>{answer}</p></article>)}</section>
    {isVisibility && <section><h2>Learn more about AI search and SEO</h2><div className="hyaw-content-grid">{insightPreviews.map(item => <article className="hyaw-content-card" key={item.slug}><div className="hyaw-kicker">{item.category}</div><h3>{item.title}</h3><a href={`/insights/${item.slug}/`}>Read the guide</a></article>)}</div><p className="hyaw-visibility-note"><a className="hyaw-inline-link" href="/insights/">Visit the knowledge center</a></p></section>}
    <section><h2>Related services</h2><div className="hyaw-content-grid">{serviceCatalog.filter(item => item.slug !== slug).map(item => <article className="hyaw-content-card" key={item.slug}><h3>{item.name}</h3><p>{item.summary}</p><a href={`/services/${item.slug}/`}>Learn more</a></article>)}</div></section>
    <section className="hyaw-content-cta"><h2>Talk to Hyaw</h2><p>Tell us about your business goals and current challenges. We'll discuss a suitable scope.</p><a href={`mailto:${company.email}`}>Contact Hyaw</a></section>
  </ContentShell>;
}
