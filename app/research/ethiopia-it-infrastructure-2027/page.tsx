import ContentShell from '../../content-shell';
import { company } from '../../../lib/site-content';
import { jsonLd, pageMetadata } from '../../../lib/seo';

const title = "IT Infrastructure and Digital Readiness in Ethiopia — 2027";
const path = '/research/ethiopia-it-infrastructure-2027/';
const description = "A proposed study of hosting, cloud adoption, operational resilience and IT service needs in Ethiopia.";
export const metadata = pageMetadata(title + ' | Study Protocol', description, path);

export default function StudyPage() {
  const url = company.url + path;
  const schema = { '@context': 'https://schema.org', '@type': 'WebPage', name: title + ' — Study Protocol', description, url, publisher: { '@id': company.url + '/#organization' }, inLanguage: 'en' };
  return <ContentShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <article className="hyaw-guide">
      <header className="hyaw-content-intro"><nav className="hyaw-breadcrumbs" aria-label="Breadcrumb"><a href="/research/">Research</a><span aria-hidden="true">/</span><span>Study protocol</span></nav><div className="hyaw-kicker">Planned study · Managed technology services</div><h1>{title}</h1><p className="hyaw-guide-byline">By <a href="/about/">Hyaw Technologies</a></p><p>{description}</p></header>
      <section><h2>Research questions</h2><ul><li>Which hosting and cloud arrangements do participating organizations report?</li><li>What backup, recovery and security practices are reported?</li><li>What barriers affect managed IT and outsourcing adoption?</li></ul></section>
      <section><h2>Proposed scope</h2><p>Recruit Ethiopian organizations across documented sectors and size bands. Separate public website infrastructure observations from internal IT survey responses.</p></section>
      <section><h2>Data collection</h2><p>Collect public DNS, HTTPS and hosting signals through nonintrusive checks. Use voluntary surveys for cloud use, backup testing, recovery planning and IT support models. Record unknown values and avoid collecting credentials, internal network details or exploitable configurations.</p></section>
      <section><h2>Limitations</h2><p>Public infrastructure signals may reflect intermediaries rather than actual hosting. Internal practices are self-reported unless independently verified. Do not publish organization-specific security weaknesses or infer national readiness from the sample.</p></section>
      <section><h2>Planned outputs</h2><p>Aggregate hosting and cloud patterns, reported resilience practices, IT support needs and limitations.</p></section>
      <section><h2>Current status</h2><p>Data collection and validation are pending. No findings or rankings are available. Hyaw offers commercial services in this field; the study will disclose relevant relationships and apply consistent criteria.</p><p>See our <a href="/research/methodology/">research methodology</a>.</p></section>
    </article>
  </ContentShell>;
}
