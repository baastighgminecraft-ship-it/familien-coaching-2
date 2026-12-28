// Central link helpers. Vite sets BASE_URL from `--base=...` (see the GitHub
// Pages workflow), so legal pages keep working under any repository name.

export type LegalPage = 'impressum' | 'datenschutz' | 'agb' | 'cookies'

export function legalHref(page: LegalPage): string {
  return `${import.meta.env.BASE_URL}${page}.html`
}

// The email form is handled by the small Worker on Freebuff Sites. When the
// page itself is served by that Worker (dev or Sites), a relative path works.
// On GitHub Pages the Worker lives at this public URL.
export const LEADS_ENDPOINT = import.meta.env.DEV
  ? '/api/leads'
  : 'https://herzfaden-api-7ubb9c.freebuff.site/api/leads'
