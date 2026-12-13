export const dynamic = 'force-static';

export function GET() {
  return new Response(`<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Hyaw Technologies API Documentation</title></head>
<body>
<main>
<h1>Hyaw Technologies Public Company API</h1>
<p>Read-only access to public company information and service offerings. No authentication is required.</p>
<h2>GET /api/company/</h2>
<p>Returns HTTP 200 with a JSON object containing name, website, location, description and a services array. Each service contains its name, summary and public URL.</p>
<p><a href="/api/company/">View JSON response</a></p>
<p><a href="/api/openapi.json">OpenAPI 3.1 specification</a></p>
<p><a href="/.well-known/api-catalog">API catalog</a></p>
</main>
</body>
</html>`, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
