import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = { children: ReactNode }
type State = { hasError: boolean }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('WildPath UI error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="system-fallback container">
          <p className="section-label">System note</p>
          <h1 className="section-title">Something interrupted the trail.</h1>
          <p className="section-lead">
            Refresh the page to continue. If it keeps happening, return home and try another path.
          </p>
          <a className="btn btn-dark" href="/">
            Back to home
          </a>
        </section>
      )
    }

    return this.props.children
  }
}
