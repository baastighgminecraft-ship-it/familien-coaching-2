import { ArrowLeft, Cookie as CookieIcon, FileText, Scale, ShieldCheck } from 'lucide-react'
import { useEffect, type ComponentType } from 'react'

import { Logo } from '../components/Logo'
import { ThemeToggle } from '../components/ThemeToggle'
import { LanguageProvider } from '../i18n'
import { hasOpenLegalPlaceholders, legalConfig, openLegalPlaceholders } from '../legalConfig'
import { cx } from '../lib/cx'
import { legalHref, type LegalPage as LegalPageKind } from '../lib/links'
import { ThemeProvider } from '../theme'
import { Agb } from './Agb'
import { Cookies } from './Cookies'
import { Datenschutz } from './Datenschutz'
import { Impressum } from './Impressum'

type PageMeta = {
  label: string
  heading: string
  title: string
  description: string
  Icon: ComponentType<{ className?: string }>
}

const pageMeta: Record<LegalPageKind, PageMeta> = {
  impressum: {
    label: 'Impressum',
    heading: 'Impressum',
    title: 'Impressum – Herzfaden',
    description: 'Impressum und Anbieterkennzeichnung von Herzfaden – Familiencoaching mit Fatima.',
    Icon: Scale,
  },
  datenschutz: {
    label: 'Datenschutz',
    heading: 'Datenschutzerklärung',
    title: 'Datenschutzerklärung – Herzfaden',
    description:
      'Informationen zur Verarbeitung personenbezogener Daten bei Herzfaden – Familiencoaching mit Fatima.',
    Icon: ShieldCheck,
  },
  agb: {
    label: 'AGB',
    heading: 'Allgemeine Geschäftsbedingungen',
    title: 'AGB & Widerrufsrecht – Herzfaden',
    description:
      'Allgemeine Geschäftsbedingungen und Widerrufsbelehrung von Herzfaden – Familiencoaching mit Fatima.',
    Icon: FileText,
  },
  cookies: {
    label: 'Cookie-Hinweis',
    heading: 'Cookie-Hinweis',
    title: 'Cookie-Hinweis – Herzfaden',
    description: 'Cookie-Hinweis von Herzfaden: keine Tracking-Cookies, nur notwendige lokale Einstellungen.',
    Icon: CookieIcon,
  },
}

const pageOrder: LegalPageKind[] = ['impressum', 'datenschutz', 'agb', 'cookies']

export function LegalPage({ page }: { page: LegalPageKind }) {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <LegalView page={page} />
      </ThemeProvider>
    </LanguageProvider>
  )
}

function LegalView({ page }: { page: LegalPageKind }) {
  const meta = pageMeta[page]
  const { Icon } = meta
  const home = import.meta.env.BASE_URL
  const showDraft = hasOpenLegalPlaceholders()

  // LanguageProvider updates <html lang> and the title for the main page. Run
  // after it so legal pages always stay German and keep their own title.
  useEffect(() => {
    document.documentElement.lang = 'de'
    const id = requestAnimationFrame(() => {
      document.documentElement.lang = 'de'
      document.title = meta.title
      document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
    })
    return () => cancelAnimationFrame(id)
  }, [meta])

  return (
    <div className="flex min-h-screen flex-col bg-bg text-fg">
      <header className="border-b border-line">
        <div className="mx-auto flex w-full max-w-[1120px] items-center justify-between gap-3 px-5 py-4 sm:px-8">
          {/* The shared Logo links to "#". On legal pages the logo should lead
              back to the main page instead. */}
          <div
            onClickCapture={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
              const anchor = (event.target as Element | null)?.closest?.('a')
              if (!anchor) return
              event.preventDefault()
              window.location.assign(home)
            }}
          >
            <Logo />
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href={home}
              className="inline-flex h-9 items-center gap-1.5 rounded-[12px] px-3 text-[13px] font-medium text-muted transition-colors hover:bg-fg/[0.06] hover:text-fg"
            >
              <ArrowLeft className="size-4" />
              <span className="hidden sm:inline">Zur Startseite</span>
              <span className="sm:hidden">Start</span>
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative mx-auto w-full max-w-[860px] flex-1 px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        {showDraft && <DraftNotice />}

        <div className="flex items-center gap-2 text-[13px] font-medium text-accent">
          <Icon className="size-4" />
          Rechtliches
        </div>
        <h1 className="mt-3 text-balance text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
          {meta.heading}
        </h1>
        <p className="mt-3 text-[14px] text-faint">Stand: {legalConfig.updated}</p>

        <nav aria-label="Rechtliche Seiten" className="mt-7 flex flex-wrap gap-2">
          {pageOrder.map((key) => {
            const active = key === page
            return (
              <a
                key={key}
                href={legalHref(key)}
                aria-current={active ? 'page' : undefined}
                className={cx(
                  'inline-flex h-9 items-center rounded-[12px] px-3.5 text-[13px] font-medium transition-colors',
                  active
                    ? 'depth relative bg-surface text-fg'
                    : 'text-muted hover:bg-fg/[0.05] hover:text-fg',
                )}
              >
                {pageMeta[key].label}
              </a>
            )
          })}
        </nav>

        <article className="mt-2 pb-4">
          {page === 'impressum' && <Impressum />}
          {page === 'datenschutz' && <Datenschutz />}
          {page === 'agb' && <Agb />}
          {page === 'cookies' && <Cookies />}
        </article>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-4 px-5 py-7 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {legalConfig.brand} · {legalConfig.ownerFirstName}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {pageOrder.map((key) => (
              <li key={key}>
                <a
                  href={legalHref(key)}
                  className={cx('transition-colors hover:text-fg', key === page && 'text-fg')}
                >
                  {pageMeta[key].label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-[1120px] px-5 pb-8 sm:px-8">
          <p className="text-[12.5px] leading-relaxed text-faint">
            Familiencoaching ist keine Psychotherapie und ersetzt keine ärztliche oder psychotherapeutische Behandlung.
          </p>
        </div>
      </footer>
    </div>
  )
}

function DraftNotice() {
  const missing = openLegalPlaceholders()
  return (
    <div
      role="note"
      className="mb-9 rounded-card-sm border border-amber-500/45 bg-amber-500/10 p-4 text-[14px] leading-relaxed text-fg sm:p-5"
    >
      <p className="font-semibold">Wichtig: Pflichtangaben noch nicht vollständig</p>
      <p className="mt-1.5 text-muted">
        In{' '}
        <code className="rounded-[5px] bg-fg/[0.07] px-1.5 py-0.5 text-[13px] text-fg">src/legalConfig.ts</code> fehlen
        noch: {missing.join(', ')}. Ergänze sie vor der Veröffentlichung durch die echten Angaben der Anbieterin. Erst
        danach sind Impressum, Datenschutzerklärung, AGB und Cookie-Hinweis vollständig.
      </p>
    </div>
  )
}
