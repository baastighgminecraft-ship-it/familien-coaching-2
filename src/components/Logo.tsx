import { useId } from 'react'

import { useContent } from '../i18n'
import { cx } from '../lib/cx'

// The mark is one continuous thread. It rises from the bottom point, winds
// around both lobes of a heart and crosses itself at the tip, where the loose
// end runs out like a thread. The path is drawn in a 64 x 64 grid.
const THREAD =
  'M30.6 53.2 C 23.6 46.2 10.8 34.2 10.8 24.2 C 10.8 15.4 17.2 10.2 24 10.2 C 28.2 10.2 31 12.8 32 17.6 C 33 12.8 35.8 10.2 40 10.2 C 46.8 10.2 53.2 15.4 53.2 24.2 C 53.2 34.2 41.2 46.6 35.2 50.6 C 33.6 52.2 31.4 55.6 27.4 57.2 C 24.6 58.3 21.6 58.3 18.6 57.4'

export function LogoMark({ className }: { className?: string }) {
  // Logo is on the page twice (header and footer / legal pages), so each
  // gradient needs its own id.
  const gradientId = `hf-logo-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <span
      aria-hidden
      className={cx(
        'relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-[11px] shadow-[0_5px_12px_-5px_rgb(226_87_19/0.55)]',
        className,
      )}
    >
      <svg viewBox="0 0 64 64" className="size-full" aria-hidden focusable="false">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff8a3a" />
            <stop offset="0.5" stopColor="#e85713" />
            <stop offset="1" stopColor="#d98f08" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" fill={`url(#${gradientId})`} />
        <path
          d={THREAD}
          fill="none"
          stroke="#fff8f2"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(32 32) scale(0.85) translate(-32 -33.6)"
        />
      </svg>
      {/* Soft top light, so the tile reads as a lit button even in dark mode. */}
      <span className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0_rgb(255_255_255/0.42),inset_0_0_0_1px_rgb(255_255_255/0.16)]" />
    </span>
  )
}

export function Logo({ className, nameClassName }: { className?: string; nameClassName?: string }) {
  const { brand } = useContent()
  return (
    <a
      href="#top"
      aria-label={brand.name}
      className={cx(
        'inline-flex shrink-0 items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-fg',
        className,
      )}
    >
      <LogoMark />
      <span className={nameClassName}>{brand.name}</span>
    </a>
  )
}
