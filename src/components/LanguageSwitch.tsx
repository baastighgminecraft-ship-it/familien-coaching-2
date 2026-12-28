import { useId } from 'react'

import { localeNames, locales, type Locale } from '../content'
import { useI18n } from '../i18n'
import { cx } from '../lib/cx'

// Two-option switch with a flag per language. German is the default.
export function LanguageSwitch() {
  const { locale, setLocale, t } = useI18n()
  return (
    <div
      role="group"
      aria-label={t.language.label}
      className="depth relative flex h-10 shrink-0 items-center gap-0.5 rounded-[12px] bg-fg/[0.04] p-0.5"
    >
      {locales.map((code) => {
        const active = code === locale
        return (
          <button
            key={code}
            type="button"
            lang={code}
            onClick={() => setLocale(code)}
            aria-pressed={active}
            aria-label={localeNames[code]}
            title={localeNames[code]}
            className={cx(
              'flex h-9 items-center gap-1.5 rounded-[9px] px-2 text-[12px] font-medium transition-colors sm:px-2.5',
              active ? 'bg-fg/[0.1] text-fg' : 'text-muted hover:bg-fg/[0.04] hover:text-fg',
            )}
          >
            <Flag code={code} />
            <span aria-hidden className="hidden xl:inline">
              {code.toUpperCase()}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function Flag({ code }: { code: Locale }) {
  // useId can contain characters that break url(#...) references.
  const clipId = `flag-uk-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

  if (code === 'de') {
    return (
      <svg
        viewBox="0 0 18 12"
        aria-hidden
        className="h-3 w-[18px] shrink-0 overflow-hidden rounded-[2px] ring-1 ring-fg/20"
      >
        <rect width="18" height="4" fill="#151515" />
        <rect y="4" width="18" height="4" fill="#DD0000" />
        <rect y="8" width="18" height="4" fill="#FFCE00" />
      </svg>
    )
  }

  // Union Jack, simplified from the public-domain construction sheet.
  return (
    <svg
      viewBox="0 0 60 30"
      aria-hidden
      className="h-3 w-[18px] shrink-0 overflow-hidden rounded-[2px] ring-1 ring-fg/20"
    >
      <clipPath id={clipId}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${clipId})`} stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  )
}
