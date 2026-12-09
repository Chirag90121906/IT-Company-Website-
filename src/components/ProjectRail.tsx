import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react'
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
  const [dragging, setDragging] = useState(false)
  const dragStartX = useRef<number | null>(null)
  const dragStartScroll = useRef(0)
  const moved = useRef(false)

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

  const goTo = (index: number) => {
    const node = trackRef.current
    if (!node) return
    const card = node.querySelector<HTMLElement>('.rail-card')
    const distance = card ? card.offsetWidth + 16 : node.clientWidth * 0.8
    node.scrollTo({ left: index * distance, behavior: 'smooth' })
  }

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const node = trackRef.current
    if (!node) return
    dragStartX.current = event.clientX
    dragStartScroll.current = node.scrollLeft
    moved.current = false
    setDragging(true)
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const node = trackRef.current
    if (!node || dragStartX.current === null) return
    const delta = event.clientX - dragStartX.current
    if (Math.abs(delta) > 4) moved.current = true
    node.scrollLeft = dragStartScroll.current - delta
  }

  const endDrag = () => {
    dragStartX.current = null
    setDragging(false)
  }

  const onClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!moved.current) return
    event.preventDefault()
    event.stopPropagation()
    moved.current = false
  }

  const activeIndex = Math.round(progress * Math.max(projects.length - 1, 0))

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

      <div
        className={`rail-viewport${dragging ? ' is-dragging' : ''}`}
        ref={trackRef}
        tabIndex={0}
        aria-label="Horizontal portfolio showcase"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
      >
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
      <div className="rail-dots" role="group" aria-label="Portfolio position">
        {projects.map((project, index) => (
          <button
            key={project.slug}
            type="button"
            className={activeIndex === index ? 'is-active' : undefined}
            aria-label={`Go to ${project.name}`}
            aria-current={activeIndex === index ? 'true' : undefined}
            onClick={() => goTo(index)}
          >
            <span />
          </button>
        ))}
      </div>
      <p className="rail-note">Fictional demonstration concepts. Drag, swipe or use the arrows to browse.</p>
    </section>
  )
}
