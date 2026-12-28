import { AnimatePresence, motion } from 'motion/react'
import { CalendarHeart, Clock, HeartHandshake } from 'lucide-react'
import { useEffect, useRef, useState, type ComponentType, type KeyboardEvent } from 'react'

import showcaseEveryday from '../assets/photos/showcase-everyday.webp'
import showcaseFirst from '../assets/photos/showcase-first.webp'
import showcaseSessions from '../assets/photos/showcase-sessions.webp'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useContent } from '../i18n'
import { cx } from '../lib/cx'

type Panel = { image: string; Icon: ComponentType<{ className?: string }> }

const panels: Record<string, Panel> = {
  first: { image: showcaseFirst, Icon: HeartHandshake },
  sessions: { image: showcaseSessions, Icon: Clock },
  everyday: { image: showcaseEveryday, Icon: CalendarHeart },
}

export function Showcase() {
  const { showcase } = useContent()
  const [active, setActive] = useState(showcase.tabs[0].key)
  const sectionRef = useRef<HTMLElement>(null)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const current = showcase.tabs.find((tab) => tab.key === active) ?? showcase.tabs[0]
  const panel = panels[current.key] ?? panels.first
  const PanelIcon = panel.Icon

  // Warm the photo cache shortly before the section scrolls into view, so a
  // tab switch never waits on the network.
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const load = () => {
      for (const entry of Object.values(panels)) {
        const image = new Image()
        image.src = entry.image
      }
    }
    if (typeof IntersectionObserver === 'undefined') {
      load()
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          load()
          observer.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  function select(key: string, focus = false) {
    setActive(key)
    if (focus) tabRefs.current[key]?.focus()
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const keys = showcase.tabs.map((tab) => tab.key)
    const index = keys.indexOf(active)
    let next: string | undefined
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = keys[(index + 1) % keys.length]
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = keys[(index - 1 + keys.length) % keys.length]
    else if (event.key === 'Home') next = keys[0]
    else if (event.key === 'End') next = keys[keys.length - 1]
    if (next !== undefined) {
      event.preventDefault()
      select(next, true)
    }
  }

  return (
    <section id="insights" ref={sectionRef} className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={showcase.eyebrow} title={showcase.title} align="left" />
        <p className="mt-4 max-w-2xl text-[13px] leading-relaxed text-faint">{showcase.note}</p>
        <div className="mt-10 grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-12">
          <Reveal>
            <div role="tablist" aria-label={showcase.title} aria-orientation="vertical" className="flex flex-col gap-1">
              {showcase.tabs.map((tab) => {
                const isActive = tab.key === active
                return (
                  <button
                    key={tab.key}
                    ref={(el) => {
                      tabRefs.current[tab.key] = el
                    }}
                    id={`showcase-tab-${tab.key}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="showcase-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => select(tab.key)}
                    onKeyDown={onTabKeyDown}
                    className={cx(
                      'relative w-full rounded-card-sm px-5 py-4 text-left transition-colors',
                      isActive ? 'bg-surface' : 'hover:bg-fg/[0.03]',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="showcase-active"
                        aria-hidden
                        className="depth absolute inset-0 rounded-card-sm"
                        transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                      />
                    )}
                    <span className={cx('relative block text-[16px] font-semibold', isActive ? 'text-fg' : 'text-muted')}>
                      {tab.title}
                    </span>
                    <span className="relative mt-1 block text-[14px] leading-relaxed text-muted">{tab.description}</span>
                  </button>
                )
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              id="showcase-panel"
              role="tabpanel"
              aria-labelledby={`showcase-tab-${current.key}`}
              tabIndex={0}
              className="depth relative aspect-[4/3] overflow-hidden rounded-card bg-surface shadow-glow sm:aspect-[16/10]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={panel.image}
                    alt={current.alt}
                    loading="lazy"
                    decoding="async"
                    width={1248}
                    height={832}
                    sizes="(min-width: 1024px) 720px, calc(100vw - 40px)"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/50 via-black/10 to-transparent"
                  />
                  <div className="glass absolute bottom-3 left-3 right-3 flex items-center gap-2.5 rounded-[16px] p-2.5 pr-4 text-[13px] font-medium text-fg sm:bottom-6 sm:left-6 sm:right-auto sm:text-[14px]">
                    <span className="grid size-8 shrink-0 place-items-center rounded-[11px] bg-accent/15 text-accent">
                      <PanelIcon className="size-4" />
                    </span>
                    {current.meta}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
