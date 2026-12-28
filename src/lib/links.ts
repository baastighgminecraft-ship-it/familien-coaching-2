// Central link helpers. Vite sets BASE_URL from `--base=...` (see the GitHub
// Pages workflow), so legal pages keep working under any repository name.

export type LegalPage = 'impressum' | 'datenschutz' | 'agb' | 'cookies'

export function legalHref(page: LegalPage): string {
  return `${import.meta.env.BASE_URL}${page}.html`
}

// The contact form is handled by the small Worker on Freebuff Sites. When the
// page itself is served by that Worker (dev or Sites), a relative path works.
// On GitHub Pages the Worker lives at this public URL. Set VITE_LEADS_ENDPOINT
// at build time to point a build at another endpoint.
const DEFAULT_LEADS_ENDPOINT = 'https://herzfaden-api-7ubb9c.freebuff.site/api/leads'
const SAME_ORIGIN_ENDPOINT = '/api/leads'

export const LEADS_ENDPOINT =
  import.meta.env.VITE_LEADS_ENDPOINT || (import.meta.env.DEV ? SAME_ORIGIN_ENDPOINT : DEFAULT_LEADS_ENDPOINT)
