import ContentShell from '../../content-shell';
import { company } from '../../../lib/site-content';
import { jsonLd, pageMetadata } from '../../../lib/seo';

const title = 'The State of AI Search Visibility in Ethiopia — 2027';
const path = '/research/ethiopia-ai-search-visibility-2027/';
const description = 'Planned research protocol for studying how 100 Ethiopian businesses appear in search and AI-generated recommendations. Results are not yet available.';
export const metadata = pageMetadata(title + ' | Study Protocol', description, path);

export default function StudyPage() {
  const url = company.url + path;
  const schema = { '@context': 'https://schema.org', '@type': 'WebPage', name: title + ' — Study Protocol', description, url, publisher: { '@id': company.url + '/#organization' }, inLanguage: 'en' };
  return <ContentShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <article className="hyaw-guide">
      <header className="hyaw-content-intro"><nav className="hyaw-breadcrumbs" aria-label="Breadcrumb"><a href="/research/">Research</a><span aria-hidden="true">/</span><span>Study protocol</span></nav><div className="hyaw-kicker">Planned study · No results yet</div><h1>{title}</h1><p className="hyaw-guide-byline">By <a href="/about/">Hyaw Technologies</a></p><p>{description}</p></header>
      <section><h2>Research questions</h2><ul><li>How frequently do AI assistants mention, recommend and cite Ethiopian businesses?</li><li>Which public sources appear in their responses?</li><li>What observable website and business identity signals accompany visibility?</li></ul></section>
      <section><h2>Proposed scope</h2><p>Target 100 businesses across five sectors: commercial banking, hospitality, retail, technology and professional services. Aim for 20 per sector, subject to documented eligibility and availability. Test ChatGPT and Gemini using consistent branded and unbranded queries and record search context and citations.</p></section>
      <section><h2>Sampling limitations</h2><p>The financial sector sample will consist of 20 Ethiopian commercial banks. It does not represent the entire financial sector, including insurance companies, microfinance institutions and fintech providers. Findings should therefore be interpreted within the scope of the selected banking institutions.</p><p>The other four sector samples are also limited to selected businesses and must not be interpreted as representative of their entire sectors or Ethiopia as a whole. The final report will disclose selection criteria, actual sample sizes, exclusions and missing observations.</p></section>
      <section><h2>Planned outputs</h2><p>Sector-level mention, recommendation and citation rates, technical audit summaries, source patterns, limitations and a reproducible data dictionary. Publish the actual sample size and valid observation counts alongside every result.</p></section>
      <section><h2>Current status</h2><p>Data collection and validation are pending. No rankings, statistics or conclusions are available. The target sample size is a plan, not a completed observation count.</p><p>See our <a href="/research/methodology/">research methodology</a> for sampling, measurement and conflict-of-interest standards.</p></section>
    </article>
  </ContentShell>;
}
