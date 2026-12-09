import { Fragment } from 'react'
import { legalDocuments } from '../data/legalDocuments'

export function LegalDocumentPage({ slug }: { slug: string }) {
  const doc = legalDocuments[slug]
  if (!doc) return null

  return (
    <>
      <section className="page-hero section-pad">
        <div className="section-kicker">
          <span>{doc.number} / AETHERON</span>
          <span>INDEPENDENT TECHNOLOGY PARTNER</span>
        </div>
        <h1>
          {doc.title}
          <br />
          <em>{doc.em}</em>
        </h1>
        <p>{doc.heroCopy}</p>
      </section>
      <section className="legal-page section-pad">
        <span className="eyebrow">DEMONSTRATION CONTENT · LAST UPDATED DECEMBER 2026</span>
        <h2>{doc.heading}</h2>
        <p>{doc.intro}</p>
        {doc.sections.map(section => (
          <Fragment key={section.heading}>
            <h3>{section.heading}</h3>
            {section.paragraphs.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Fragment>
        ))}
      </section>
    </>
  )
}
