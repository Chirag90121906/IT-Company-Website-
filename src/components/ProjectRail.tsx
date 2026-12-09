import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects } from '../data/siteContent'
import { getProjectMedia } from '../data/projectMedia'
import { ScrambleText } from './ScrambleText'

/** Native horizontal portfolio rail with drag-free scrolling, buttons and progress. */
export function ProjectRail() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const update = useCallback(() => {
    const node = trackRef.current
    if (!node) return
    const max = node.scrollWidth - node.clientWidth
    const ratio = max > 0 ? node.scrollLeft / max : 0
    setProgress(ratio)
    setAtStart(node.scrollLeft <= 4)
    setAtEnd(max <= 4 || node.scrollLeft >= max - 4)
  }, [])

  useEffect(() => {
    const node = trackRef.current
    if (!node) return
    update()
    const observer = new ResizeObserver(update)
    observer.observe(node)
    node.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      node.removeEventListener('scroll', update)
    }
  }, [update])

  const scroll = (direction: number) => {
    const node = trackRef.current
    if (!node) return
    const card = node.querySelector<HTMLElement>('.rail-card')
    const distance = card ? card.offsetWidth + 16 : node.clientWidth * 0.8
    node.scrollBy({ left: direction * distance, behavior: 'smooth' })
  }

  return (
    <section className="project-rail section-pad" aria-labelledby="project-rail-title">
      <div className="section-kicker">
        <span><ScrambleText text="SELECTED CONCEPTS" /> / SIDE BY SIDE</span>
        <span>FICTIONAL DEMONSTRATION PROJECTS</span>
      </div>
      <div className="rail-head">
        <h2 id="project-rail-title">
          Explore the work
          <br />
          <em>in motion.</em>
        </h2>
        <div className="rail-controls" role="group" aria-label="Portfolio rail controls">
          <button type="button" onClick={() => scroll(-1)} disabled={atStart} aria-label="Scroll portfolio left">
            <ArrowLeft size={16} />
          </button>
          <button type="button" onClick={() => scroll(1)} disabled={atEnd} aria-label="Scroll portfolio right">
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className="rail-viewport" ref={trackRef} tabIndex={0} aria-label="Horizontal portfolio showcase">
        <div className="rail-track">
          {projects.map((project, index) => {
            const media = getProjectMedia(project.slug)
            return (
              <Link className="rail-card media-zoom" to={`/work/${project.slug}`} key={project.slug}>
                <div className="rail-media">
                  <img
                    src={media.src}
                    srcSet={media.srcSet}
                    sizes="(max-width: 650px) 82vw, (max-width: 900px) 78vw, 38vw"
                    width={media.width}
                    height={media.height}
                    alt={media.alt}
                    style={{ objectPosition: media.position }}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="rail-index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="rail-industry">{project.industry}</span>
                </div>
                <div className="rail-copy">
                  <span className="rail-name">{project.name}</span>
                  <h3>{project.title}</h3>
                  <div className="rail-tags">
                    {project.stack.slice(0, 3).map(tag => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <span className="rail-open">
                    View concept <ArrowUpRight size={15} />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      <div className="rail-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${Math.max(progress, 0.06)})` }} />
      </div>
      <p className="rail-note">Fictional demonstration concepts. Drag, swipe or use the arrows to browse.</p>
    </section>
  )
}
