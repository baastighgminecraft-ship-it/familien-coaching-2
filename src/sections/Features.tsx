import { HeartHandshake, MessageCircle, Sunrise, TrendingUp } from 'lucide-react'
import type { ComponentType } from 'react'

import featureBoundaries from '../assets/photos/feature-boundaries.webp'
import featureConflict from '../assets/photos/feature-conflict.webp'
import featureEveryday from '../assets/photos/feature-everyday.webp'
import featureProgress from '../assets/photos/feature-progress.webp'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import type { FeatureKey } from '../content'
import { useContent } from '../i18n'

type Visual = {
  image: string
  Icon: ComponentType<{ className?: string }>
  width: number
  height: number
  position: string
}

// Each card uses a real-life scene that matches its topic. `position` keeps
// the faces in frame when the photo is cropped to the card shape.
const visuals: Record<FeatureKey, Visual> = {
  conflict: { image: featureConflict, Icon: MessageCircle, width: 1248, height: 832, position: '50% 25%' },
  boundaries: { image: featureBoundaries, Icon: HeartHandshake, width: 1184, height: 880, position: '55% 40%' },
  progress: { image: featureProgress, Icon: TrendingUp, width: 1184, height: 880, position: '55% 45%' },
  everyday: { image: featureEveryday, Icon: Sunrise, width: 1248, height: 832, position: '50% 0%' },
}

export function Features() {
  const { features } = useContent()
  return (
    <section id="features" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={features.eyebrow} title={features.title} description={features.description} />
        {/* Equal columns keep every photo wide enough that no face is cropped at tablet widths. */}
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
          {features.items.map((item, i) => {
            const visual = visuals[item.key]
            const Icon = visual.Icon
            return (
              <Reveal key={item.key} delay={(i % 2) * 0.08} className="h-full">
                <article className="depth group relative flex h-full flex-col overflow-hidden rounded-card bg-surface shadow-glow transition-colors duration-300 hover:[--depth-edge:var(--edge-strong)]">
                  <div className="relative aspect-[4/3] overflow-hidden md:aspect-[16/10]">
                    <img
                      src={visual.image}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      width={visual.width}
                      height={visual.height}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      style={{ objectPosition: visual.position }}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span
                      aria-hidden
                      className="glass absolute left-4 top-4 grid size-9 place-items-center rounded-[12px] text-accent"
                    >
                      <Icon className="size-[18px]" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col border-t border-line p-5 sm:p-6">
                    <h3 className="text-[17px] font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-1.5 text-pretty text-[14.5px] leading-relaxed text-muted">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
