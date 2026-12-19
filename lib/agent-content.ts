import { company, serviceCatalog, generalFaq } from './site-content';
import { serviceDetails } from './service-details';
import { industries } from './industry-content';
import { articles } from './insight-content';

const link = (label: string, path: string) => `[${label}](${company.url}${path})`;
const pairs = (items: readonly (readonly string[])[]) => items.map(([name, description]) => `### ${name}\n\n${description}`).join('\n\n');
const services = serviceCatalog.map(item => link(item.name, `/services/${item.slug}/`));
const details = serviceDetails.map(item => link(item.name, `/services/${item.parent}/${item.slug}/`));
const guides = articles.map(item => link(item.title, `/insights/${item.slug}/`));
const sectors = industries.map(item => link(item.name, `/industries/${item.slug}/`));
const bullets = (items: readonly string[]) => items.map(item => '- ' + item).join('\n');

export function agentIndex() {
  return [
    '# ' + company.name,
    '> ' + company.description,
    '## Company',
    bullets([link('Homepage', '/'), link('About', '/about/'), link('FAQ', '/faq/'), link('Complete service and guide text', '/llms-full.txt')]),
    '## Services',
    bullets([...services, ...details]),
    '## Industry solutions',
    bullets(sectors),
    '## Guides',
    bullets(guides),
    '## Contact',
    company.location + '\n\nEmail: ' + company.email + '\n\nPhone: ' + company.phone,
  ].join('\n\n') + '\n';
}

export function agentFullText() {
  const serviceText = [...serviceCatalog.map(item => ({ ...item, path: `/services/${item.slug}/` })), ...serviceDetails.map(item => ({ ...item, path: `/services/${item.parent}/${item.slug}/` }))].map(item =>
    [`## ${item.title}`, link('Source page', item.path), item.summary, item.intro, '### Deliverables', pairs(item.deliverables), '### Who this is for', item.audience, '### FAQ', pairs(item.faq)].join('\n\n'));
  const industryText = industries.map(item => [`## ${item.title}`, link('Source page', `/industries/${item.slug}/`), item.summary, item.intro, pairs(item.problems), '### FAQ', pairs(item.faq)].join('\n\n'));
  const guideText = articles.map(item => [`## ${item.title}`, link('Source page', `/insights/${item.slug}/`), item.description, item.answer, ...item.sections.map(([heading, paragraphs]) => `### ${heading}\n\n${paragraphs.join('\n\n')}`), '### Checklist', bullets(item.checklist), '### References', bullets(item.sources.map(([label, href]) => `[${label}](${href})`))].join('\n\n'));
  return [agentIndex().trim(), '## Company FAQ', pairs(generalFaq), ...serviceText, ...industryText, ...guideText].join('\n\n---\n\n') + '\n';
}
