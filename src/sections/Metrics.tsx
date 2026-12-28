import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { useContent, useI18n } from '../i18n'

function formatValue(value: number, decimals: number, localeTag: string): string {
  return value.toLocaleString(localeTag, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}

function CountUp({
  value,
  decimals = 0,
  suffix = '',
  label,
}: {
  value: number
  decimals?: number
  suffix?: string
  label: string
}) {
  const { locale } = useI18n()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduceMotion = useReducedMotion()
  const [display, setDisplay] = useState(0)
  const localeTag = locale === 'de' ? 'de-DE' : 'en-US'
  const finalText = `${formatValue(value, decimals, localeTag)}${suffix}`

  useEffect(() => {
    if (!inView) return
    if (reduceMotion) {
      setDisplay(value)
      return
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (current) => setDisplay(current),
    })
    return () => controls.stop()
  }, [inView, reduceMotion, value])

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{label}: {finalText}</span>
      <span aria-hidden>
        {formatValue(display, decimals, localeTag)}
        {suffix}
      </span>
    </span>
  )
}

export function Metrics() {
  const { metrics } = useContent()
  return (
    <section className="border-t border-line py-20">
      <Container>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {metrics.map((metric, i) => (
            <Reveal key={metric.label} delay={i * 0.08}>
              <div className="flex flex-col-reverse gap-2 md:items-center md:text-center">
                <dt className="text-[14px] text-muted">{metric.label}</dt>
                <dd className="text-[40px] font-semibold leading-none tracking-[-0.03em] sm:text-[48px]">
                  <CountUp
                    value={metric.value}
                    decimals={'decimals' in metric ? metric.decimals : 0}
                    suffix={'suffix' in metric ? metric.suffix : ''}
                    label={metric.label}
                  />
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  )
}
