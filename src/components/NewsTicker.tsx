import { Link } from 'react-router-dom'
import { articles } from '../data/siteContent'

/** A quiet horizontal headline ticker. Pauses on hover and keyboard focus. */
export function NewsTicker() {
  const items = articles.slice(0, 5)

  return (
    <div className="news-ticker" role="region" aria-label="Latest demonstration articles">
      <span className="news-ticker-label">LATEST</span>
      <div className="news-ticker-viewport">
        <div className="news-ticker-track">
          {[0, 1].map(copy => (
            <div
              className="news-ticker-group"
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
            >
              {items.map(article => (
                <Link key={`${copy}-${article.slug}`} to={`/blog/${article.slug}`}>
                  <span>{article.category}</span>
                  {article.title}
                  <i aria-hidden="true">✳</i>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
