import '@fontsource-variable/figtree'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from './App'
import { LegalPage } from './legal/LegalPage'
import type { LegalPage as LegalPageKind } from './lib/links'
import './styles.css'

const legalPages: LegalPageKind[] = ['impressum', 'datenschutz', 'agb', 'cookies']
const rootElement = document.getElementById('root')!
const requestedPage = rootElement.dataset.page
const legalPage = legalPages.find((page) => page === requestedPage)

// The landing page is the default. The legal HTML files (generated at build
// time from the same shell) only set data-page on #root.
createRoot(rootElement).render(
  <StrictMode>{legalPage ? <LegalPage page={legalPage} /> : <App />}</StrictMode>,
)
