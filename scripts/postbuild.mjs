// Post-build steps:
// 1. Strips files the Sites uploader refuses (hidden files and source maps)
//    from the build output, so `deploy.json` can point straight at dist/.
// 2. Creates the German legal pages (impressum.html, datenschutz.html,
//    agb.html, cookies.html) from the built index.html shell. Each page only
//    sets `data-page` on #root; src/main.tsx renders the legal view instead of
//    the landing page.
import { readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

// The GitHub Pages workflow passes SITE_BASE="/<repository-name>/". The local
// default matches the current repository so a plain `bun run build` also
// produces correct canonical URLs.
const base = (process.env.SITE_BASE || '/familien-coaching-2/').replace(/\/?$/, '/')
const legalPages = {
  impressum: {
    title: 'Impressum – Herzfaden',
    description: 'Impressum und Anbieterkennzeichnung von Herzfaden – Familiencoaching mit Fatima.',
  },
  datenschutz: {
    title: 'Datenschutzerklärung – Herzfaden',
    description: 'Informationen zur Verarbeitung personenbezogener Daten bei Herzfaden – Familiencoaching mit Fatima.',
  },
  agb: {
    title: 'AGB & Widerrufsrecht – Herzfaden',
    description: 'Allgemeine Geschäftsbedingungen und Widerrufsbelehrung von Herzfaden – Familiencoaching mit Fatima.',
  },
  cookies: {
    title: 'Cookie-Hinweis – Herzfaden',
    description: 'Cookie-Hinweis von Herzfaden: keine Tracking-Cookies, nur notwendige lokale Einstellungen.',
  },
}

function clean(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (name.startsWith('.') || name.endsWith('.map')) {
      rmSync(path, { recursive: true, force: true })
      continue
    }
    if (statSync(path).isDirectory()) clean(path)
  }
}

function escapeHtml(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function createLegalPages(clientDir) {
  const shell = readFileSync(join(clientDir, 'index.html'), 'utf8')
  if (!shell.includes('<div id="root"></div>')) {
    throw new Error('postbuild: index.html shell has no empty #root element')
  }
  for (const [page, meta] of Object.entries(legalPages)) {
    let html = shell.replace('<div id="root"></div>', `<div id="root" data-page="${page}"></div>`)
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
    html = html.replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    )
    const pageUrl = `https://baastighgminecraft-ship-it.github.io${base}${page}.html`
    html = html.replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${pageUrl}" />`,
    )
    html = html.replace(
      /<meta property="og:url" content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${pageUrl}" />`,
    )
    html = html.replace(
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    )
    html = html.replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    )
    html = html.replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    )
    writeFileSync(join(clientDir, `${page}.html`), html)
  }
}

const distDir = fileURLToPath(new URL('../dist', import.meta.url))
clean(distDir)
createLegalPages(join(distDir, 'client'))
