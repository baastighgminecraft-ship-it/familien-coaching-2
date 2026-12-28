import { Component, type ErrorInfo, type ReactNode } from 'react'

type State = { failed: boolean }

// Last line of defence: if a render error ever slips through, show a calm
// message with a way back instead of a blank page.
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false }

  static getDerivedStateFromError(): State {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unexpected UI error', error, info)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="grid min-h-screen place-items-center bg-bg px-6 text-center text-fg">
        <div className="max-w-md">
          <p className="text-[22px] font-semibold tracking-tight">Da ist etwas schiefgelaufen.</p>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">
            Something went wrong. Bitte laden Sie die Seite neu.
          </p>
          <a
            href={import.meta.env.BASE_URL}
            className="mt-6 inline-flex h-11 items-center rounded-control bg-fg px-5 text-[14px] font-medium text-bg"
          >
            Zur Startseite
          </a>
        </div>
      </div>
    )
  }
}
