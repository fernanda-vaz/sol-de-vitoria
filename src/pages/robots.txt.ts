import { absoluto } from '../lib/seo'
export function GET() {
  return new Response(
    `User-agent: *
Disallow: /api/
Sitemap: ${absoluto('/sitemap.xml')}
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  )
}
