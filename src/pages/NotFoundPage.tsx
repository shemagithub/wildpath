import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'

export function NotFoundPage() {
  usePageMeta(
    'Page not found',
    'This WildPath page does not exist. Return home or browse services, adventures, and articles.',
  )

  return (
    <section className="not-found page-section">
      <div className="container not-found-inner">
        <p className="section-label">404</p>
        <h1 className="section-title">This path does not exist.</h1>
        <p className="section-lead">
          The page may have moved. Choose a clear route below — services, adventures, articles, or
          home.
        </p>
        <div className="not-found-actions">
          <Link className="btn btn-primary" to="/">
            Home
          </Link>
          <Link className="btn btn-dark" to="/services">
            Browse services
          </Link>
          <Link className="btn btn-dark" to="/adventures">
            Adventures
          </Link>
          <Link className="btn btn-dark" to="/articles">
            Articles
          </Link>
        </div>
      </div>
    </section>
  )
}
