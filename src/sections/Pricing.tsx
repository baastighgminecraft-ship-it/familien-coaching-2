import { Check, Phone, Video } from 'lucide-react'
import type { ComponentType } from 'react'

import type { Content } from '../content'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useContent, useI18n } from '../i18n'
import { priceNote } from '../legalConfig'
import { legalHref } from '../lib/links'
import { cx } from '../lib/cx'

type FormatKey = Content['pricing']['formats'][number]['key']

// Every session is a video or phone call, so the pricing section only lists
// the two formats instead of a location toggle. Icons are keyed by format.
const formatIcons: Record<FormatKey, ComponentType<{ className?: string }>> = {
  video: Video,
  phone: Phone,
}

export function Pricing() {
  const { pricing } = useContent()
  const { locale } = useI18n()
  return (
    <section id="pricing" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={pricing.eyebrow} title={pricing.title} description={pricing.description} />

        <Reveal className="mt-10 flex justify-center">
          <ul aria-label={pricing.formatsLabel} className="flex flex-wrap justify-center gap-2">
            {pricing.formats.map((format) => {
              const Icon = formatIcons[format.key]
              return (
                <li
                  key={format.key}
                  className="depth relative inline-flex h-11 items-center gap-2 rounded-control bg-surface px-4 text-[14px] font-medium text-fg"
                >
                  <Icon className="size-4 text-accent" aria-hidden />
                  {format.label}
                </li>
              )
            })}
          </ul>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {pricing.tiers.map((tier, i) => {
            const priceLabel = locale === 'de' ? `${tier.price} €` : `€${tier.price}`
            return (
              <Reveal key={tier.name} delay={i * 0.08} className="h-full">
                <article
                  className={cx(
                    'depth relative flex h-full flex-col rounded-card bg-surface p-7',
                    tier.popular
                      ? '[--depth-edge:var(--edge-accent)] [--depth-highlight:var(--edge-accent-2)] [box-shadow:var(--popular-shadow)]'
                      : 'shadow-glow',
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-[17px] font-semibold tracking-tight">{tier.name}</h3>
                    {tier.popular && (
                      <span className="shrink-0 rounded-[8px] bg-accent/15 px-2 py-1 text-[12px] font-medium text-accent">
                        {pricing.popular}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 min-h-[64px] text-pretty text-[14px] leading-snug text-muted">{tier.description}</p>
                  <div className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="text-[44px] font-semibold leading-none tracking-[-0.03em] tabular-nums">{priceLabel}</span>
                    <span className="text-[14px] text-muted">{tier.unit}</span>
                  </div>
                  <Button
                    href="#cta"
                    variant={tier.popular ? 'primary' : 'secondary'}
                    className="mt-7 w-full"
                    onClick={() => window.dispatchEvent(new CustomEvent('herzfaden:topic', { detail: tier.topic }))}
                  >
                    {tier.cta}
                  </Button>
                  <ul className="mt-7 flex flex-col gap-3 border-t border-line pt-7">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-[14px] text-fg/90">
                        <span
                          aria-hidden
                          className="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-[6px] bg-fg/[0.08]"
                        >
                          <Check className="size-3" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-8">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-2 text-center text-[13px] leading-relaxed text-faint">
            <p>{priceNote()}</p>
            <p>
              {pricing.disclaimerPrefix}{' '}
              <a
                href={legalHref('agb')}
                className="font-medium text-accent underline decoration-accent/40 underline-offset-[3px] hover:decoration-accent"
              >
                {pricing.termsLabel}
              </a>{' '}
              {pricing.disclaimerJoin}{' '}
              <a
                href={legalHref('datenschutz')}
                className="font-medium text-accent underline decoration-accent/40 underline-offset-[3px] hover:decoration-accent"
              >
                {pricing.privacyLabel}
              </a>
              {pricing.disclaimerEnd}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
