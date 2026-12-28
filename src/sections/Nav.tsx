import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

import { Button } from '../components/Button'
import { LanguageSwitch } from '../components/LanguageSwitch'
import { Logo } from '../components/Logo'
import { ThemeToggle } from '../components/ThemeToggle'
import { useContent } from '../i18n'
import { cx } from '../lib/cx'

export function Nav() {
  const { nav, a11y } = useContent()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Move focus into the sheet, close it with Escape, and never leave it open
  // when the layout switches to the desktop navigation.
  useEffect(() => {
    if (!open) return
    const frame = requestAnimationFrame(() => firstLinkRef.current?.focus())
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        menuButtonRef.current?.focus()
        return
      }
      // Keep keyboard focus inside the open dialog (aria-modal semantics).
      if (event.key !== 'Tab') return
      const sheet = document.getElementById('mobile-menu')
      if (!sheet) return
      const focusable = Array.from(
        sheet.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      ).filter((element) => element.offsetParent !== null)
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (event.shiftKey) {
        if (active === first || !sheet.contains(active)) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last) {
        event.preventDefault()
        first.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onDesktop)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onDesktop)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <motion.nav
        aria-label={a11y.mainNav}
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cx(
          'relative flex h-14 w-full max-w-[1120px] items-center justify-between gap-2 rounded-control-lg px-3 pl-4 transition-[background-color,box-shadow] duration-300',
          scrolled || open ? 'depth bg-bg/70 [box-shadow:var(--nav-shadow)] backdrop-blur-xl' : 'bg-transparent',
        )}
      >
        <Logo nameClassName="hidden min-[360px]:inline" />
        <ul className="hidden items-center gap-0.5 lg:flex">
          {nav.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex h-10 items-center whitespace-nowrap rounded-[12px] px-2.5 text-[14px] text-muted transition-colors hover:bg-fg/[0.06] hover:text-fg xl:px-3"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageSwitch />
          <ThemeToggle />
          <div className="hidden items-center gap-2 lg:flex">
            <Button href={nav.cta.href} className="h-10! rounded-[12px] px-4 text-[14px]">
              {nav.cta.label}
            </Button>
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={open ? nav.menuClose : nav.menuOpen}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-[12px] text-fg transition-colors hover:bg-fg/[0.06] lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.button
            key="scrim"
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 -z-10 cursor-default bg-fg/25 backdrop-blur-[2px] lg:hidden"
          />
        )}
        {open && (
          <motion.div
            key="sheet"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={a11y.mobileMenu}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="depth absolute inset-x-4 top-[76px] max-h-[calc(100dvh-100px)] overflow-y-auto rounded-card bg-surface p-3 shadow-glow lg:hidden"
          >
            <ul className="flex flex-col">
              {nav.links.map((link, index) => (
                <li key={link.href}>
                  <a
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={link.href}
                    onClick={close}
                    className="flex h-12 items-center rounded-control px-3 text-[16px] text-fg transition-colors hover:bg-fg/[0.06]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-2 border-t border-line pt-3">
              <Button href={nav.cta.href} onClick={close} className="h-12! w-full">
                {nav.cta.label}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
