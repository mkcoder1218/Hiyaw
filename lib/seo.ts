import type { Metadata } from 'next';
import { company } from './site-content';
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = new URL(path, company.url).toString();
  return { title, description, alternates: { canonical: url },
    openGraph: { type: 'website', siteName: company.name, title, description, url },
    twitter: { card: 'summary', title, description } };
}
export const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': company.url + '/#organization',
  name: company.name,
  alternateName: company.brand,
  url: company.url + '/',
  logo: company.url + '/branding/hyaw-mark.png',
  description: company.description,
  email: company.emails,
  telephone: company.phones.map(phone => phone.number),
  address: { '@type': 'PostalAddress', addressLocality: 'Addis Ababa', addressCountry: 'ET' },
  areaServed: { '@type': 'Country', name: 'Ethiopia' },
};
export function jsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
