import { NextRequest, NextResponse } from 'next/server';
import TurndownService from 'turndown';

const contentSignal = 'ai-train=no, search=yes, ai-input=yes';
const vary = 'Accept, RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Router-Segment-Prefetch';

function wantsMarkdown(accept: string): boolean {
  return accept.split(',').some((entry) => {
    const [mediaType, ...parameters] = entry.trim().toLowerCase().split(';');
    if (mediaType.trim() !== 'text/markdown') return false;
    const quality = parameters.find((parameter) => /^\s*q\s*=/.test(parameter));
    if (!quality) return true;
    const value = Number(quality.split('=')[1].trim());
    return Number.isFinite(value) && value > 0 && value <= 1;
  });
}

function htmlResponse() {
  const response = NextResponse.next();
  response.headers.set('Vary', vary);
  response.headers.set('Content-Signal', contentSignal);
  return response;
}

export async function proxy(request: NextRequest) {
  if (
    !['GET', 'HEAD'].includes(request.method) ||
    request.headers.has('rsc') ||
    !wantsMarkdown(request.headers.get('accept') ?? '')
  ) {
    return htmlResponse();
  }

  // Only fetch a trusted deployment origin, never an arbitrary Host or URL.
  const origin = process.env.NODE_ENV === 'development'
    ? 'http://localhost:' + (process.env.PORT || '3000')
    : process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL
      ? 'https://' + process.env.VERCEL_URL
      : 'https://www.hyaw.tech';
  const target = new URL(origin);
  target.pathname = request.nextUrl.pathname;

  try {
    const html = await fetch(target, {
      headers: { Accept: 'text/html' },
      redirect: 'error',
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });

    if (!html.ok || !html.headers.get('content-type')?.includes('text/html')) {
      return htmlResponse();
    }

    const converter = new TurndownService({
      headingStyle: 'atx',
      bulletListMarker: '-',
      codeBlockStyle: 'fenced',
    });
    converter.remove(['head', 'script', 'style', 'noscript', 'nav', 'footer', 'iframe', 'button', 'form']);
    converter.remove((node) => node.nodeName.toLowerCase() === 'svg');
    converter.addRule('absoluteLinks', {
      filter: (node) => node.nodeName === 'A' && !!node.getAttribute('href'),
      replacement: (content, node) => {
        const href = (node as HTMLElement).getAttribute('href') || '';
        try {
          const url = new URL(href, target);
          if (!['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol)) return content;
          return '[' + (content.trim() || url.href) + '](' + url.href.replace(/\(/g, '%28').replace(/\)/g, '%29') + ')';
        } catch {
          return content;
        }
      },
    });

    const markdown = converter.turndown(await html.text()).trim();
    if (!markdown) return htmlResponse();

    const headers = new Headers({
      'Content-Type': 'text/markdown; charset=utf-8',
      'Vary': vary,
      'Content-Signal': contentSignal,
      'Cache-Control': 'private, no-store',
      'Content-Location': target.href,
    });
    const link = html.headers.get('link');
    if (link) headers.set('Link', link);

    return new NextResponse(request.method === 'HEAD' ? null : markdown + '\n', {
      status: 200,
      headers,
    });
  } catch {
    // Keep the website accessible if conversion or origin retrieval fails.
    return htmlResponse();
  }
}

export const config = {
  matcher: [
    '/',
    '/about',
    '/faq',
    '/services/:path*',
    '/industries/:path*',
    '/insights/:path*',
  ],
};
