import ContentShell from '../../content-shell';
import { company } from '../../../lib/site-content';
import { jsonLd, pageMetadata } from '../../../lib/seo';

const title = "AI Adoption and Business Automation in Ethiopia — 2027";
const path = '/research/ethiopia-business-automation-ai-2027/';
const description = "A proposed study of business workflows, software adoption, automation barriers and AI use among Ethiopian organizations.";
export const metadata = pageMetadata(title + ' | Study Protocol', description, path);

export default function StudyPage() {
  const url = company.url + path;
  const schema = { '@context': 'https://schema.org', '@type': 'WebPage', name: title + ' — Study Protocol', description, url, publisher: { '@id': company.url + '/#organization' }, inLanguage: 'en' };
  return <ContentShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <article className="hyaw-guide">
      <header className="hyaw-content-intro"><nav className="hyaw-breadcrumbs" aria-label="Breadcrumb"><a href="/research/">Research</a><span aria-hidden="true">/</span><span>Study protocol</span></nav><div className="hyaw-kicker">Planned study · Business automation & AI</div><h1>{title}</h1><p className="hyaw-guide-byline">By <a href="/about/">Hyaw Technologies</a></p><p>{description}</p></header>
      <section><h2>Research questions</h2><ul><li>Which business processes remain manual among participating organizations?</li><li>Which CRM, ERP, HRM and AI tools do participants report using?</li><li>What barriers and measurable outcomes do participants report?</li></ul></section>
      <section><h2>Proposed scope</h2><p>Recruit a documented sample of Ethiopian organizations across sectors and size bands. Define automation and AI adoption before collecting responses.</p></section>
      <section><h2>Data collection</h2><p>Use voluntary structured surveys and consented interviews. Record sector, size band, workflow category, adoption stage and reported outcomes. Separate self-reported time savings from independently measured outcomes; do not request confidential records.</p></section>
      <section><h2>Limitations</h2><p>Participation is voluntary and may favor digitally mature businesses. Self-reported adoption and savings are not independently verified unless explicitly documented. The sample cannot establish national adoption rates or causal effects.</p></section>
      <section><h2>Planned outputs</h2><p>Workflow and adoption distributions, reported barriers, anonymized examples and response denominators.</p></section>
      <section><h2>Current status</h2><p>Data collection and validation are pending. No findings or rankings are available. Hyaw offers commercial services in this field; the study will disclose relevant relationships and apply consistent criteria.</p><p>See our <a href="/research/methodology/">research methodology</a>.</p></section>
    </article>
  </ContentShell>;
}
