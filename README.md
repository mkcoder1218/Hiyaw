# Hyaw Technologies

Next.js App Router website for Hyaw Technologies. The existing React portfolio and GSAP scenes are retained; dedicated service, about and FAQ pages are statically prerendered by Next.js.

## Local development

Use Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

## Verification

```bash
npm run typecheck
npm run build
npm run start
```

Visit the homepage, /services/, all four service pages, /about/, /faq/, /robots.txt and /sitemap.xml. Verify source HTML, metadata, structured data, animation and reduced motion on desktop and mobile. The canonical origin is https://www.hyaw.tech; the apex host https://hyaw.tech must permanently redirect to it in the deployment configuration.

The former Vite init script and obfuscated Tailwind configuration code are not used. Review prior deployment logs and rotate any exposed credentials if needed. No Gemini API key is embedded in client bundles.
