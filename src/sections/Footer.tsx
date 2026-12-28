import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { useContent } from '../i18n'
import { legalHref, type LegalPage } from '../lib/links'

const legalOrder: LegalPage[] = ['impressum', 'datenschutz', 'agb', 'cookies']

export function Footer() {
  const { footer } = useContent()
  return (
    <footer className="pb-10 pt-20">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr] lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-muted">{footer.blurb}</p>
            <p className="mt-4 max-w-xs text-[12.5px] leading-relaxed text-faint">{footer.photoNote}</p>
          </div>

          {footer.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-[13px] font-medium text-fg">{column.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-[28px] items-center text-[14px] text-muted transition-colors hover:text-fg"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <nav aria-label={footer.legalTitle}>
            <p className="text-[13px] font-medium text-fg">{footer.legalTitle}</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {legalOrder.map((page) => (
                <li key={page}>
                  <a
                    href={legalHref(page)}
                    className="inline-flex min-h-[28px] items-center text-[14px] text-muted transition-colors hover:text-fg"
                  >
                    {footer.legalLinks[page]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-line pt-6 text-[13px] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.legal}</p>
          {footer.legalNote && <p>{footer.legalNote}</p>}
        </div>
      </Container>
    </footer>
  )
}
