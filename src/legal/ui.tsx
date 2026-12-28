import type { ReactNode } from 'react'

import { legalAddressLines, legalConfig, legalOwnerFullName } from '../legalConfig'
import { cx } from '../lib/cx'

export const linkClass =
  'font-medium text-accent underline decoration-accent/40 underline-offset-[3px] transition-colors hover:decoration-accent'

export function H2({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="mt-12 scroll-mt-28 border-t border-line pt-8 text-[22px] font-semibold leading-snug tracking-[-0.02em] text-fg sm:text-[25px]"
    >
      {children}
    </h2>
  )
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="mt-7 text-[17px] font-semibold leading-snug text-fg">{children}</h3>
}

export function P({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx('mt-3 text-[15.5px] leading-[1.75] text-muted', className)}>{children}</p>
}

export function UL({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ul
      className={cx(
        'mt-3 list-disc space-y-2 pl-5 text-[15.5px] leading-[1.7] text-muted marker:text-accent',
        className,
      )}
    >
      {children}
    </ul>
  )
}

export function OL({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ol
      className={cx(
        'mt-3 list-decimal space-y-2 pl-5 text-[15.5px] leading-[1.7] text-muted marker:font-medium marker:text-accent',
        className,
      )}
    >
      {children}
    </ol>
  )
}

export function B({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-fg">{children}</strong>
}

export function ExtA({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  )
}

export function Box({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        'mt-5 rounded-card-sm bg-surface-2 p-5 text-[14.5px] leading-[1.7] text-fg',
        className,
      )}
    >
      {children}
    </div>
  )
}

// Reusable provider address block (also used in the withdrawal form).
export function ProviderAddress() {
  return (
    <address className="not-italic text-muted">
      {legalConfig.brand} – Familiencoaching
      <br />
      {legalOwnerFullName()}
      <br />
      {legalAddressLines().map((line) => (
        <span key={line}>
          {line}
          <br />
        </span>
      ))}
    </address>
  )
}

export function ProviderBlock() {
  return (
    <Box>
      <ProviderAddress />
      <p className="mt-3 text-muted">
        Telefon: {legalConfig.phone}
        <br />
        E-Mail: {legalConfig.email}
      </p>
    </Box>
  )
}
