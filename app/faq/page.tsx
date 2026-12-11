import ContentShell from '../content-shell';
import { generalFaq } from '../../lib/site-content';
import { pageMetadata } from '../../lib/seo';
export const metadata = pageMetadata('Frequently Asked Questions', 'Answers about Hyaw Technologies, SEO, GEO, software development and how to contact our team in Addis Ababa, Ethiopia.', '/faq/');
export default function FaqPage() {
  return <ContentShell><div className="hyaw-content-intro"><div className="hyaw-kicker">Answers</div><h1>Frequently asked questions</h1></div>
    <section>{generalFaq.map(([question, answer]) => <article className="hyaw-content-faq" key={question}><h2>{question}</h2><p>{answer}</p></article>)}</section>
    <section className="hyaw-content-cta"><h2>Explore our services</h2><a href="/services/">View all services</a></section>
  </ContentShell>;
}
