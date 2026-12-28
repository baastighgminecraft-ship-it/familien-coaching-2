import { Cookie } from 'lucide-react'
import { useEffect, useState } from 'react'

import { useI18n } from '../i18n'
import { legalHref } from '../lib/links'
import { Button } from './Button'

const STORAGE_KEY = 'herzfaden:cookie-notice'

const copy = {
  de: {
    label: 'Cookie-Hinweis',
    title: 'Nur das Nötigste',
    text: 'Diese Website setzt keine Tracking- oder Werbe-Cookies. Gespeichert werden nur Ihre Sprache und Ihr Design – lokal in Ihrem Browser.',
    more: 'Mehr erfahren',
    dismiss: 'Verstanden',
  },
  en: {
    label: 'Cookie notice',
    title: 'Only what is needed',
    text: 'This website sets no tracking or advertising cookies. Only your language and display preference are stored – locally in your browser.',
    more: 'Learn more',
    dismiss: 'Got it',
  },
} as const

// Honest, non-blocking notice. The site uses no optional cookies, so there is
// no accept/reject choice to make (§ 25 Abs. 2 Nr. 2 TDDDG).
export function CookieNotice() {
  const { locale } = useI18n()
  const t = copy[locale]
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) !== '1') setVisible(true)
    } catch {
      // Storage blocked (private mode): show the notice for this visit only.
      setVisible(true)
    }
  }, [])

  if (!visible) return null

  function dismiss() {
    setVisible(false)
    try {
      window.localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // Storage blocked: dismissing still works for this visit.
    }
  }

  return (
    <div
      role="region"
      aria-label={t.label}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-3 sm:px-5 sm:pb-5"
    >
      <div className="depth relative pointer-events-auto flex w-full max-w-[700px] flex-col gap-3 rounded-card bg-surface p-4 shadow-glow sm:flex-row sm:items-center sm:gap-4 sm:py-3.5 sm:pl-4 sm:pr-4">
        <span
          aria-hidden
          className="hidden size-10 shrink-0 place-items-center rounded-[13px] bg-accent/12 text-accent sm:grid"
        >
          <Cookie className="size-5" />
        </span>
        <div className="min-w-0 flex-1 text-left">
          <p className="text-[14px] font-semibold leading-snug text-fg">{t.title}</p>
          <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{t.text}</p>
        </div>
        <div className="flex shrink-0 items-center justify-end gap-3">
          <a
            href={legalHref('cookies')}
            className="text-[13px] font-medium text-accent underline decoration-accent/40 underline-offset-[3px] transition-colors hover:decoration-accent"
          >
            {t.more}
          </a>
          <Button onClick={dismiss} className="h-10! px-4 text-[13px]">
            {t.dismiss}
          </Button>
        </div>
      </div>
    </div>
  )
}
