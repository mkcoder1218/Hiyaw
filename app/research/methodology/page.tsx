import ContentShell from '../../content-shell';
import { company } from '../../../lib/site-content';
import { jsonLd, pageMetadata } from '../../../lib/seo';

export const metadata = pageMetadata('Research Methodology', 'Hyaw Research standards for sampling, AI search testing, technical audits and transparent reporting.', '/research/methodology/');

export default function MethodologyPage() {
  const url = company.url + '/research/methodology/';
  const schema = { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Hyaw Research Methodology', url, publisher: { '@id': company.url + '/#organization' }, inLanguage: 'en' };
  return <ContentShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <article className="hyaw-guide">
      <header className="hyaw-content-intro"><nav className="hyaw-breadcrumbs" aria-label="Breadcrumb"><a href="/research/">Research</a><span aria-hidden="true">/</span><span>Methodology</span></nav><div className="hyaw-kicker">Research standards · Version 1.0</div><h1>Research methodology</h1><p>Proposed protocol for studying digital visibility. This document describes planned methods, not completed findings.</p></header>
      <section><h2>Sampling</h2><p>Define eligible businesses, sectors and public discovery sources before testing. Deduplicate by business identity and domain. Record exclusions and sampling dates. A convenience sample must not be represented as nationally representative.</p></section>
      <section><h2>Search and AI observations</h2><p>Use predefined branded and unbranded prompts in fresh sessions where possible. Record exact prompts, platform, model when available, language, location settings, date, search availability, responses and cited URLs. Repeat tests and report variation rather than treating a single response as a ranking.</p></section>
      <section><h2>Technical website audit</h2><p>Record HTTP accessibility, indexability directives, canonical URLs, sitemap availability, structured data and publicly observable business identity signals. Do not infer actual indexing or traffic from crawlability alone.</p></section>
      <section><h2>Surveys and interviews</h2><p>Use voluntary informed participation, predefined questions and documented recruitment criteria. Distinguish self-reported responses from independently observed evidence. Report response counts, missing answers and selection bias. Publish aggregate or anonymized findings and avoid collecting sensitive internal information.</p></section>
      <section><h2>Measurement and quality control</h2><p>Report mention rate, recommendation rate and citation rate separately as positive eligible observations divided by valid observations. Report denominators, missing observations and failed requests. Preserve source evidence and review ambiguous classifications before publication.</p></section>
      <section><h2>Independence and privacy</h2><p>Hyaw sells digital visibility, software development, automation and managed technology services and has a commercial interest in these subjects. Disclose client relationships and any inclusion of Hyaw. Apply the same criteria to every business, avoid paid placements, collect only necessary public business information and redact personal information from released evidence.</p></section>
      <section><h2>Publication and limitations</h2><p>Publish collection dates, sample composition, definitions, aggregate results, limitations and a de-identified dataset where appropriate. Document corrections and protocol changes. AI answers vary over time and by context; observations cannot establish causation or guarantee future recommendations.</p></section>
      <section><h2>Study protocols</h2><p><a href="/research/ethiopia-ai-search-visibility-2027/">The State of AI Search Visibility in Ethiopia — 2027</a></p><p><a href="/research/ethiopia-software-development-2027/">Ethiopia Software Development Company Rankings — 2027</a></p><p><a href="/research/ethiopia-business-automation-ai-2027/">AI Adoption and Business Automation in Ethiopia — 2027</a></p><p><a href="/research/ethiopia-it-infrastructure-2027/">IT Infrastructure and Digital Readiness in Ethiopia — 2027</a></p></section>
    </article>
  </ContentShell>;
}
