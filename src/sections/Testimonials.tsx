import { Container } from '../components/Container'
import { Monogram } from '../components/Monogram'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useContent, useI18n } from '../i18n'

export function Testimonials() {
  const { testimonials } = useContent()
  const { locale } = useI18n()
  const [openQuote, closeQuote] = locale === 'de' ? ['„', '“'] : ['“', '”']

  return (
    <section id="customers" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={testimonials.eyebrow} title={testimonials.title} />
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.items.map((item, i) => (
            <Reveal key={item.name} delay={(i % 3) * 0.08} className="h-full">
              <figure className="depth relative flex h-full flex-col justify-between rounded-card bg-surface p-6 shadow-glow">
                <blockquote className="text-pretty text-[15px] leading-relaxed text-fg/90">
                  {openQuote}
                  {item.quote}
                  {closeQuote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Monogram
                    initials={item.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')}
                    hue={item.hue}
                    className="size-9 text-[12px]"
                  />
                  <div className="min-w-0">
                    <p className="text-[14px] font-medium">{item.name}</p>
                    <p className="text-pretty text-[13px] leading-snug text-muted">{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
