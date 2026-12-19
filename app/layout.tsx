import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { company } from '../lib/site-content';
import { jsonLd, organization } from '../lib/seo';
import '../style.css';
import '../hero-animation.css';
import '../collaboration-animation.css';
import '../project-layout-fixes.css';
import '../work-services-animation.css';
import '../manifesto-process.css';
import '../about-animation.css';
import '../founder-showcase.css';
import '../contact-animation.css';
import '../selected-work-redesign.css';
import '../nav-scrollspy.css';
import '../mobile-responsive-fixes.css';
import '../viewport-scenes.css';
import '../mobile-about-stability.css';
import './content-pages.css';

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: { default: 'Hyaw Technologies | SEO, GEO & Software Development in Ethiopia', template: '%s | Hyaw Technologies' },
  description: company.description,
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon', sizes: '128x128' },
      { url: '/branding/hyaw-mark.png', type: 'image/png', sizes: '128x128' },
    ],
    apple: [{ url: '/branding/hyaw-mark.png', sizes: '128x128', type: 'image/png' }],
  },
};
export const viewport: Viewport = { themeColor: '#f3f0e8' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organization) }} />
    {children}
  </body></html>;
}
