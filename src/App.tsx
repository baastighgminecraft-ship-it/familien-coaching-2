import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'

import { CookieNotice } from './components/CookieNotice'
import { ErrorBoundary } from './components/ErrorBoundary'
import { useContent, LanguageProvider } from './i18n'
import { About } from './sections/About'
import { Cta } from './sections/Cta'
import { Faq } from './sections/Faq'
import { Features } from './sections/Features'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Metrics } from './sections/Metrics'
import { Nav } from './sections/Nav'
import { Pricing } from './sections/Pricing'
import { Showcase } from './sections/Showcase'
import { Steps } from './sections/Steps'
import { Testimonials } from './sections/Testimonials'
import { ThemeProvider } from './theme'

// The page is a stack of independent sections. Remove or reorder freely;
// copy for each language lives in src/content.ts.
function Shell() {
  const { a11y } = useContent()

  // Deep links such as /#pricing are resolved before React renders the target.
  // Scroll to it once after mount, respecting the reduced-motion preference.
  useEffect(() => {
    const { hash } = window.location
    if (!hash || hash.length < 2) return
    const frame = requestAnimationFrame(() => {
      let target: HTMLElement | null = null
      try {
        target = document.getElementById(decodeURIComponent(hash.slice(1)))
      } catch {
        target = null
      }
      if (!target) return
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <>
      <span id="top" aria-hidden="true" className="absolute left-0 top-0" />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-control focus:bg-surface focus:px-4 focus:py-2.5 focus:text-[14px] focus:font-medium focus:text-fg focus:shadow-glow"
      >
        {a11y.skip}
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Features />
        <Steps />
        <About />
        <Showcase />
        <Metrics />
        <Testimonials />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <CookieNotice />
    </>
  )
}

export function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <ThemeProvider>
          <MotionConfig reducedMotion="user">
            <Shell />
          </MotionConfig>
        </ThemeProvider>
      </LanguageProvider>
    </ErrorBoundary>
  )
}
