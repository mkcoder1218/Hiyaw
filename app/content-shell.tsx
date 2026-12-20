import GoogleFavorites from './google-favorites';
import type { ReactNode } from 'react';
import { company } from '../lib/site-content';

export default function ContentShell({ children }: { children: ReactNode }) {
  return <div className="hyaw-content-shell">
    <header className="hyaw-content-header">
      <a className="hyaw-content-brand" href="/"><img src="/branding/hyaw-mark.png" alt="" />Hyaw</a>
      <nav aria-label="Main navigation"><a href="/services/">Services</a><a href="/industries/">Industries</a><a href="/insights/">Insights</a><a href="/research/">Research</a><a href="/about/">About</a><a href="/faq/">FAQs</a><a href="/#contact">Contact</a></nav>
    </header>
    <main className="hyaw-content-main">{children}</main>
    <footer className="hyaw-content-footer"><strong>{company.name}</strong><span>{company.location}</span>{company.emails.map(email => <a key={email} href={`mailto:${email}`}>{email}</a>)}{company.phones.map(phone => <a key={phone.number} href={`tel:${phone.number}`}>{phone.display}</a>)}<a href="/">Home</a><GoogleFavorites /></footer>
  </div>;
}
