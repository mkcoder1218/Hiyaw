import ContentShell from '../content-shell';
import { company } from '../../lib/site-content';
import { jsonLd, pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('Research | Ethiopian Technology and Digital Economy', 'Original research and transparent methods for studying digital visibility, software development, automation and IT infrastructure in Ethiopia.', '/research/');

export default function ResearchPage() {
  const url = company.url + '/research/';
  const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Hyaw Research', url, publisher: { '@id': company.url + '/#organization' }, hasPart: [{ '@type': 'WebPage', url: url + 'methodology/' }, { '@type': 'WebPage', url: url + 'ethiopia-ai-search-visibility-2027/' }, { '@type': 'WebPage', url: url + 'ethiopia-software-development-2027/' }, { '@type': 'WebPage', url: url + 'ethiopia-business-automation-ai-2027/' }, { '@type': 'WebPage', url: url + 'ethiopia-it-infrastructure-2027/' }] };
  return <ContentShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <header className="hyaw-content-intro"><div className="hyaw-kicker">Hyaw Research · Ethiopia</div><h1>Evidence for Ethiopia’s digital economy.</h1><p>We investigate digital visibility, software development, business automation and IT infrastructure in Ethiopia, using documented methods and reproducible observations.</p></header>
    <section><h2>Research programme</h2><div className="hyaw-content-grid">
      <article className="hyaw-content-card"><div className="hyaw-kicker">Planned study · 2027</div><h3><a href="/research/ethiopia-ai-search-visibility-2027/">The State of AI Search Visibility in Ethiopia — 2027</a></h3><p>A proposed study of 100 Ethiopian businesses. Findings have not yet been collected or published.</p><a href="/research/ethiopia-ai-search-visibility-2027/">Read study protocol</a></article>
      <article className="hyaw-content-card"><div className="hyaw-kicker">Planned study · Software development</div><h3><a href="/research/ethiopia-software-development-2027/">Ethiopia Software Development Company Rankings — 2027</a></h3><p>A planned Ethiopia-wide assessment targeting at least 50 software companies, with transparent scoring and Hyaw excluded from competitive ranking.</p><a href="/research/ethiopia-software-development-2027/">Read study protocol</a></article>
      <article className="hyaw-content-card"><div className="hyaw-kicker">Planned study · Business automation & AI</div><h3><a href="/research/ethiopia-business-automation-ai-2027/">AI Adoption and Business Automation in Ethiopia — 2027</a></h3><p>A proposed study of business workflows, software adoption, automation barriers and AI use among Ethiopian organizations.</p><a href="/research/ethiopia-business-automation-ai-2027/">Read study protocol</a></article>
      <article className="hyaw-content-card"><div className="hyaw-kicker">Planned study · Managed technology services</div><h3><a href="/research/ethiopia-it-infrastructure-2027/">IT Infrastructure and Digital Readiness in Ethiopia — 2027</a></h3><p>A proposed study of hosting, cloud adoption, operational resilience and IT service needs in Ethiopia.</p><a href="/research/ethiopia-it-infrastructure-2027/">Read study protocol</a></article>
      <article className="hyaw-content-card"><div className="hyaw-kicker">Research standards</div><h3><a href="/research/methodology/">Our methodology</a></h3><p>How we select businesses, record observations, handle missing data and disclose limitations.</p><a href="/research/methodology/">Read methodology</a></article>
    </div></section>
    <section className="hyaw-content-cta"><h2>Evidence before conclusions.</h2><p>Hyaw provides commercial digital visibility, software, automation and managed technology services. We disclose that interest and do not sell research placements or promise rankings.</p><a href="/about/">About Hyaw</a></section>
  </ContentShell>;
}
