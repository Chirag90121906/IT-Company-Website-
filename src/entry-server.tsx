import { StaticRouter } from 'react-router'
import { renderToString } from 'react-dom/server'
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

export function render(url: string) {
  return renderToString(
    <ThemeProvider>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </ThemeProvider>,
  )
}
