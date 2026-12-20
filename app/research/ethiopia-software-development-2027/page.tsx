import ContentShell from '../../content-shell';
import { company } from '../../../lib/site-content';
import { jsonLd, pageMetadata } from '../../../lib/seo';

const title = "The State of Software Development in Ethiopia — 2027";
const path = '/research/ethiopia-software-development-2027/';
const description = "A proposed study of Ethiopian software providers, engineering capabilities, public website quality and software delivery practices.";
export const metadata = pageMetadata(title + ' | Study Protocol', description, path);

export default function StudyPage() {
  const url = company.url + path;
  const schema = { '@context': 'https://schema.org', '@type': 'WebPage', name: title + ' — Study Protocol', description, url, publisher: { '@id': company.url + '/#organization' }, inLanguage: 'en' };
  return <ContentShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <article className="hyaw-guide">
      <header className="hyaw-content-intro"><nav className="hyaw-breadcrumbs" aria-label="Breadcrumb"><a href="/research/">Research</a><span aria-hidden="true">/</span><span>Study protocol</span></nav><div className="hyaw-kicker">Planned study · Software development</div><h1>{title}</h1><p className="hyaw-guide-byline">By <a href="/about/">Hyaw Technologies</a></p><p>{description}</p></header>
      <section><h2>Research questions</h2><ul><li>Which software services and industries do Ethiopian providers publicly describe?</li><li>What observable accessibility, performance and security signals appear on their public websites?</li><li>What delivery practices, technology choices and pricing ranges do participating providers report?</li></ul></section>
      <section><h2>Proposed scope</h2><p>Build a documented sample of Ethiopian software providers from public directories and company websites. Record eligibility, deduplicate providers and distinguish public claims from independently verified observations.</p></section>
      <section><h2>Data collection</h2><p>Audit public websites using consistent tools and settings, recording dates, URLs and test conditions. Invite providers to a voluntary survey about delivery practices, technology stacks and project pricing. Report survey response counts and distinguish quoted prices from actual project costs.</p></section>
      <section><h2>Limitations</h2><p>Public website quality is not a measure of the quality of software delivered to clients. Technology detection is incomplete, survey responses may be biased, and pricing depends on project scope. Do not perform intrusive security testing.</p></section>
      <section><h2>Planned outputs</h2><p>Service capability distributions, website audit summaries, survey response distributions and documented limitations.</p></section>
      <section><h2>Current status</h2><p>Data collection and validation are pending. No findings or rankings are available. Hyaw offers commercial services in this field; the study will disclose relevant relationships and apply consistent criteria.</p><p>See our <a href="/research/methodology/">research methodology</a>.</p></section>
    </article>
  </ContentShell>;
}
