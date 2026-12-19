/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/',
        headers: [
          {
            key: 'Link',
            value: [
              '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
              '</api/openapi.json>; rel="service-desc"; type="application/json"',
              '</api/docs/>; rel="service-doc"; type="text/html"',
              '</api/company/>; rel="describedby"; type="application/json"',
              '</llms.txt>; rel="alternate"; type="text/plain"',
            ].join(', '),
          },
        ],
      },
    ];
  },
};
export default nextConfig;
