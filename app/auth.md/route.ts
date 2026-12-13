export const dynamic = 'force-static';

const document = `# Hyaw Technologies auth.md

## Agent audience

This document is intended for AI assistants, autonomous agents, and automated API clients discovering Hyaw Technologies' public company and service information.

## Registration and provisioning

The public API supports anonymous, unauthenticated read-only access. No registration or provisioning endpoint is required or currently offered.

- Supported access method: anonymous HTTP GET.
- Public API endpoint: https://www.hyaw.tech/api/company/
- API catalog: https://www.hyaw.tech/.well-known/api-catalog
- OpenAPI specification: https://www.hyaw.tech/api/openapi.json
- API documentation: https://www.hyaw.tech/api/docs/

## Credential use

No API key, bearer token, identity assertion, account, or Authorization header is required. Do not send personal information or credentials to the public API.

## OAuth and registration methods

OAuth protected resource metadata and authorization server metadata are not published because the API is not protected. ID-JAG, verified email, and credential-issuing anonymous registration are not supported.

## Access boundaries

The API exposes public company and service information only. It does not grant access to private data, account operations, or business transactions.
`;

export function GET() {
  return new Response(document, {
    status: 200,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
