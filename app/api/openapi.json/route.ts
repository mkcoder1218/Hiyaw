import { company } from '../../../lib/site-content';

export const dynamic = 'force-static';

export function GET() {
  return Response.json({
    openapi: '3.1.0',
    info: {
      title: 'Hyaw Technologies Public Company API',
      version: '1.0.0',
      description: 'Read-only public company information and service offerings.',
    },
    servers: [{ url: company.url }],
    paths: {
      '/api/company/': {
        get: {
          operationId: 'getCompany',
          summary: 'Get public company and service information',
          security: [],
          responses: {
            '200': {
              description: 'Public company information',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    required: ['name', 'website', 'location', 'description', 'services'],
                    properties: {
                      name: { type: 'string' },
                      website: { type: 'string', format: 'uri' },
                      location: { type: 'string' },
                      description: { type: 'string' },
                      services: {
                        type: 'array',
                        items: {
                          type: 'object',
                          required: ['name', 'summary', 'url'],
                          properties: {
                            name: { type: 'string' },
                            summary: { type: 'string' },
                            url: { type: 'string', format: 'uri' },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  });
}
