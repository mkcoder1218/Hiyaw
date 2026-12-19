import GoogleFavorites from '../google-favorites';
import ContentShell from '../content-shell';
import { articles } from '../../lib/insight-content';
import { company } from '../../lib/site-content';
import { jsonLd, pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('Knowledge Center | SEO, GEO & Business Technology Guides', 'Practical guides for Ethiopian businesses on AI search, SEO, website budgets, local discovery and business automation.', '/insights/');

export default function InsightsPage() {
  const categories = [...new Set(articles.map(article => article.category))];
  const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Hyaw Knowledge Center', url: company.url + '/insights/', publisher: { '@id': company.url + '/#organization' }, mainEntity: { '@type': 'ItemList', itemListElement: articles.map((article, index) => ({ '@type': 'ListItem', position: index + 1, name: article.title, url: company.url + '/insights/' + article.slug + '/' })) } };
  return <ContentShell>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <div className="hyaw-content-intro"><div className="hyaw-kicker">Knowledge center · Hyaw Technologies</div><h1>Better questions. Better decisions.</h1><p>Practical guides for businesses in Ethiopia: discover how search and AI visibility work, compare technology investments and plan useful automation.</p>
      <GoogleFavorites />
      <nav className="hyaw-insight-categories" aria-label="Guide topics">{categories.map((category, index) => <a key={category} href={`#topic-${index}`}>{category}</a>)}</nav>
    </div>
    {categories.map((category,index) => <section key={category} id={`topic-${index}`}><h2>{category}</h2><div className="hyaw-content-grid">{articles.filter(article => article.category === category).map(article => <article className="hyaw-content-card hyaw-insight-card" key={article.slug}><div className="hyaw-kicker">{article.category}</div><h3><a href={`/insights/${article.slug}/`}>{article.title}</a></h3><p>{article.description}</p><a href={`/insights/${article.slug}/`}>Read guide</a></article>)}</div></section>)}
    <section className="hyaw-content-cta"><h2>Put the ideas into practice.</h2><p>Explore Hyaw's digital visibility, software and business automation services.</p><a href="/services/">Explore services</a></section>
  </ContentShell>;
}
