import { ArrowRight, Heart } from 'lucide-react'

import fatimaPortrait from '../assets/photos/fatima-portrait.webp'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { useContent } from '../i18n'

export function About() {
  const { about } = useContent()
  return (
    <section id="about" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16">
          <Reveal>
            <figure className="depth relative mx-auto w-full max-w-[420px] overflow-hidden rounded-[28px] bg-surface shadow-glow sm:rounded-[32px] lg:max-w-none">
              <img
                src={fatimaPortrait}
                alt={about.photoAlt}
                width={900}
                height={1124}
                loading="lazy"
                decoding="async"
                className="block aspect-[4/5] w-full object-cover"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent"
              />
              <figcaption className="glass absolute bottom-4 left-4 right-4 flex items-center gap-2 rounded-[14px] px-3.5 py-2.5 text-[13px] font-medium text-fg sm:right-auto">
                <Heart className="size-3.5 shrink-0 text-accent" />
                {about.caption}
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[13px] font-medium text-accent">{about.eyebrow}</p>
            <h2 className="mt-3 text-balance text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-[40px]">
              {about.title}
            </h2>
            <div className="mt-5 flex flex-col gap-4">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-xl text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">
                  {paragraph}
                </p>
              ))}
            </div>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {about.facts.map((fact) => (
                <li
                  key={fact}
                  className="depth relative inline-flex items-center rounded-[12px] bg-fg/[0.04] px-3.5 py-2 text-[13px] font-medium text-fg"
                >
                  {fact}
                </li>
              ))}
            </ul>
            <Button href="#cta" className="mt-8">
              {about.cta}
              <ArrowRight />
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
