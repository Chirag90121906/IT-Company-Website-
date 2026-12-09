import { useLocation } from 'react-router-dom'
import { articles, projects, roles, services } from '../data/siteContent'

const base = 'https://project1-gamma-topaz.vercel.app'

function breadcrumbName(segment: string) {
  if (segment === 'work') return 'Work'
  if (segment === 'services') return 'Services'
  if (segment === 'blog') return 'Journal'
  if (segment === 'careers') return 'Careers'
  const service = services.find((item) => item.slug === segment)
  if (service) return service.title
  const project = projects.find((item) => item.slug === segment)
  if (project) return project.name
  const article = articles.find((item) => item.slug === segment)
  if (article) return article.title
  const role = roles.find((item) => item.slug === segment)
  if (role) return role.title
  return segment.replace(/-/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase())
}

export function StructuredData() {
  const { pathname } = useLocation()
  const schemas: Record<string, unknown>[] = []

  const segments = pathname.split('/').filter(Boolean)
  if (segments.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: segments.map((segment, index) => {
        const path = `/${segments.slice(0, index + 1).join('/')}`
        return {
          '@type': 'ListItem',
          position: index + 1,
          name: breadcrumbName(segment),
          item: `${base}${path}`,
        }
      }),
    })
  }

  const service = services.find((item) => pathname === `/services/${item.slug}`)
  if (service) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.short,
      provider: { '@type': 'Organization', name: 'Aetheron (fictional demonstration)', url: base },
    })
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: `What does ${service.title.toLowerCase()} include?`,
          acceptedAnswer: { '@type': 'Answer', text: `${service.body} Scope is shaped around your requirements and team.` },
        },
        {
          '@type': 'Question',
          name: 'How do you estimate a project?',
          acceptedAnswer: { '@type': 'Answer', text: 'We first align on goals, users, constraints, and unknowns. The next step may be a focused discovery phase before we propose a delivery plan.' },
        },
        {
          '@type': 'Question',
          name: 'Can you work with our existing team?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes. We can work alongside your team or lead delivery, depending on the engagement.' },
        },
      ],
    })
  }

  const project = projects.find((item) => pathname === `/work/${item.slug}`)
  if (project) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: project.name,
      description: project.overview,
      author: { '@type': 'Organization', name: 'Aetheron (fictional demonstration)' },
      publisher: { '@type': 'Organization', name: 'Aetheron (fictional demonstration)' },
    })
  }

  const article = articles.find((item) => pathname === `/blog/${item.slug}`)
  if (article) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.excerpt,
      author: { '@type': 'Organization', name: 'Aetheron (fictional demonstration)' },
      publisher: { '@type': 'Organization', name: 'Aetheron (fictional demonstration)' },
    })
  }

  return (
    <>
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
    </>
  )
}
