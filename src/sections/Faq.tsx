import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { useState } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useContent } from '../i18n'
import { cx } from '../lib/cx'

export function Faq() {
  const { faq } = useContent()
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <Container className="max-w-[820px]">
        <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />
        <Reveal className="mt-12">
          <ul className="depth relative divide-y divide-line rounded-card bg-surface shadow-glow">
            {faq.items.map((item, i) => {
              const isOpen = open === i
              const buttonId = `faq-question-${i}`
              const panelId = `faq-answer-${i}`
              return (
                <li key={item.q}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-6 rounded-card px-5 py-5 text-left transition-colors hover:bg-fg/[0.025] sm:px-6"
                    >
                      <span className="text-[16px] font-medium leading-snug">{item.q}</span>
                      <span
                        aria-hidden
                        className={cx(
                          'depth relative grid size-8 shrink-0 place-items-center rounded-[10px] text-muted transition-transform duration-300',
                          isOpen && 'rotate-45 text-fg',
                        )}
                      >
                        <Plus className="size-4" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="body"
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-6 pr-14 text-[15px] leading-relaxed text-muted sm:px-6 sm:pr-16">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}
