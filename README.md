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

## IndexNow

After the production deployment serves the public verification file at https://www.hyaw.tech/d59edbf63ef12a919f95877acdfa41d2.txt, run the following once for the initial sitemap notification:

```bash
npm run indexnow -- --all --dry-run
npm run indexnow -- --all
```

After subsequent successful production deployments, notify only added, changed or removed URLs, for example:

```bash
npm run indexnow -- /services/digital-visibility-growth/geo-services/
```

The command verifies the production key, validates the canonical host, reads the live sitemap for the initial submission, and reports the IndexNow HTTP response. Do not repeatedly submit unchanged pages. The public key is an ownership proof, not a private API credential. The GitHub Actions workflow .github/workflows/indexnow.yml runs after a successful production deployment on main. The first run submits the live sitemap; subsequent runs compare with the last successful workflow revision and notify affected route groups. Shared content changes may trigger a full sitemap notification. Manual workflow dispatch submits the current sitemap again, if needed. Removed URLs not present in the sitemap must be submitted separately with the command above. Preview and failed deployments do not submit. IndexNow notifications do not guarantee indexing.
