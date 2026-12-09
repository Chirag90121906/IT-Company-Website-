import { Writable } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { services, projects, articles, roles } from './data/siteContent'
import App from './App'
import { ThemeProvider } from './theme'

export const routes = [
  '/',
  '/about',
  '/services',
  '/technology',
  '/lab',
  '/maturity',
  '/tools',
  '/roadmap',
  '/automation',
  '/proposal',
  '/experiences',
  '/command',
  '/mission-control',
  '/opportunity',
  '/studio',
  '/estimate',
  '/radar',
  '/book',
  '/process',
  '/industries',
  '/contact',
  '/careers',
  '/blog',
  '/privacy',
  '/terms',
  '/cookie-policy',
  '/accessibility',
  '/disclaimer',
  '/security',
  '/status',
  '/work',
  ...services.map((service) => `/services/${service.slug}`),
  ...projects.map((project) => `/work/${project.slug}`),
  ...articles.map((article) => `/blog/${article.slug}`),
  ...roles.map((role) => `/careers/${role.slug}`),
]

/**
 * Wait for every lazy route component before returning HTML. `renderToString`
 * renders Suspense fallbacks, which leaves client-only pages empty for crawlers.
 */
export function render(url: string) {
  return new Promise<string>((resolve, reject) => {
    let html = ''
    const sink = new Writable({
      write(chunk: Buffer, _encoding: BufferEncoding, callback: (error?: Error | null) => void) {
        html += chunk.toString()
        callback()
      },
    })

    const { pipe } = renderToPipeableStream(
      <ThemeProvider>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </ThemeProvider>,
      {
        onAllReady() {
          pipe(sink)
          sink.on('finish', () => resolve(html))
        },
        onError(error) {
          reject(error)
        },
      },
    )
  })
}
