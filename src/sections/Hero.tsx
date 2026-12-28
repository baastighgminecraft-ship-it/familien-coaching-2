import { motion } from 'motion/react'
import { ArrowRight, Heart, Sparkles, Star } from 'lucide-react'

import heroFamily from '../assets/photos/hero-family.webp'
import { Aurora } from '../components/Aurora'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { useContent } from '../i18n'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const { hero } = useContent()
  const [line1, line2] = hero.title
  return (
    <section className="relative overflow-hidden pt-36 pb-10 sm:pt-44">
      <Aurora />
      <div aria-hidden className="grid-lines absolute inset-x-0 top-0 h-[720px]" />
      <div aria-hidden className="noise pointer-events-none absolute inset-0" />

      <Container className="relative">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <motion.a
            href="#cta"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="depth relative inline-flex h-9 items-center gap-2 rounded-[12px] bg-fg/[0.04] pl-2.5 pr-3.5 text-[13px] text-muted backdrop-blur transition-colors hover:text-fg"
          >
            <Sparkles className="size-3.5 text-accent" />
            {hero.badge}
            <ArrowRight className="size-3.5" />
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mt-6 text-balance text-[38px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[56px] sm:leading-[1.03] md:text-[68px]"
          >
            {line1}{' '}
            {line2.split(hero.highlight)[0]}
            <span className="text-gradient">{hero.highlight}</span>
            {line2.split(hero.highlight)[1]}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mt-6 max-w-xl text-pretty text-[17px] leading-relaxed text-muted sm:text-[19px]"
          >
            {hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
          >
            <Button size="lg" href={hero.primary.href} className="w-full sm:w-auto">
              {hero.primary.label}
              <ArrowRight />
            </Button>
            <Button size="lg" variant="secondary" href={hero.secondary.href} className="w-full sm:w-auto">
              {hero.secondary.label}
            </Button>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-4 text-[13px] text-faint"
          >
            {hero.footnote}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 1, y: 22, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
          className="relative mx-auto mt-16 max-w-[1040px] sm:mt-20"
        >
          <div
            aria-hidden
            className="absolute -inset-x-8 -top-6 bottom-0 -z-10 rounded-[48px] [background-image:var(--hero-glow)] blur-3xl"
          />
          <figure className="depth relative overflow-hidden rounded-[28px] bg-surface shadow-glow sm:rounded-[36px]">
            <img
              src={heroFamily}
              alt={hero.photo.alt}
              width={1392}
              height={752}
              fetchPriority="high"
              decoding="async"
              sizes="(min-width: 1120px) 1040px, calc(100vw - 40px)"
              className="block aspect-[4/3] w-full object-cover sm:aspect-[16/9]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 via-black/10 to-transparent"
            />
            <div className="glass absolute left-3 top-3 flex items-center gap-2 rounded-[14px] py-1.5 pl-2 pr-3 text-[12px] font-medium text-fg sm:left-5 sm:top-5 sm:text-[13px]">
              <span className="grid size-5 shrink-0 place-items-center rounded-[7px] bg-accent/15 text-accent">
                <Star className="size-3 fill-current" />
              </span>
              {hero.photo.rating}
              <span className="text-muted">· {hero.photo.families}</span>
            </div>
            <figcaption className="glass absolute inset-x-3 bottom-3 rounded-[16px] p-3.5 text-left sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-sm sm:p-4">
              <p className="text-[13px] font-medium leading-snug text-fg sm:text-[15px]">{hero.photo.quote}</p>
              <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-muted">
                <Heart className="size-3.5 shrink-0 text-accent" />
                {hero.photo.quoteName}
              </p>
            </figcaption>
          </figure>
        </motion.div>
      </Container>
    </section>
  )
}
