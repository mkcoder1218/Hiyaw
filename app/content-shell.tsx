import type { ReactNode } from 'react';
import { company } from '../lib/site-content';

export default function ContentShell({ children }: { children: ReactNode }) {
  return <div className="hyaw-content-shell">
    <header className="hyaw-content-header">
      <a className="hyaw-content-brand" href="/"><img src="/branding/hyaw-mark.png" alt="" />Hyaw</a>
      <nav aria-label="Main navigation"><a href="/services/">Services</a><a href="/industries/">Industries</a><a href="/insights/">Insights</a><a href="/about/">About</a><a href="/faq/">FAQs</a><a href="/#contact">Contact</a></nav>
    </header>
    <main className="hyaw-content-main">{children}</main>
    <footer className="hyaw-content-footer"><strong>{company.name}</strong><span>{company.location}</span><a href={`mailto:${company.email}`}>{company.email}</a><a href={`tel:${company.phone}`}>+251 962 459 693</a><a href="/">Home</a></footer>
  </div>;
}
