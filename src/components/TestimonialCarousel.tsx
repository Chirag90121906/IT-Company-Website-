import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play, Quote } from 'lucide-react'
import { prefersReducedMotion } from '../lib/motion'

const testimonials = [
  {
    quote:
      'The work helped our team see the real problem more clearly — and make a confident first move.',
    name: 'Alex Morgan',
    role: 'Illustrative stakeholder · Fictional sample',
    initials: 'AM',
  },
  {
    quote:
      'We were able to agree on direction early, then keep shipping without losing the thread of the original idea.',
    name: 'Jordan Lee',
    role: 'Illustrative product lead · Fictional sample',
    initials: 'JL',
  },
  {
    quote:
      'The team stayed close to the detail while keeping the bigger picture in view. That balance made the difference.',
    name: 'Sam Rivera',
    role: 'Illustrative operations lead · Fictional sample',
    initials: 'SR',
  },
]

const AUTOPLAY_MS = 7500

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [inView, setInView] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = prefersReducedMotion()
  const active = testimonials[index % testimonials.length]
  const autoplay = playing && !reduced && !hovered && !focused && inView

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => setInView(entry.isIntersecting)),
      { threshold: 0.35 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!autoplay) return
    const timer = window.setTimeout(
      () => setIndex(current => (current + 1) % testimonials.length),
      AUTOPLAY_MS,
    )
    return () => window.clearTimeout(timer)
  }, [autoplay, index])

  const go = (direction: number) => {
    setIndex(current => (current + direction + testimonials.length) % testimonials.length)
  }

  return (
    <section
      ref={sectionRef}
      className="testimonial-section section-pad testimonial-carousel"
      aria-labelledby="testimonial-title"
      data-spotlight
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setFocused(false)
      }}
    >
      <div className="section-kicker">
        <span>FIELD NOTES</span>
        <span>FICTIONAL SAMPLE TESTIMONIALS</span>
      </div>
      <div className="testimonial-head">
        <h2 id="testimonial-title" className="sr-only">
          Sample stakeholder perspectives
        </h2>
        <span className="testimonial-quote-mark" aria-hidden="true">
          <Quote size={22} />
        </span>
        <div className="testimonial-controls" role="group" aria-label="Testimonial controls">
          <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial">
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => setPlaying(value => !value)}
            aria-label={reduced ? 'Autoplay is unavailable with reduced motion' : playing ? 'Pause testimonials' : 'Play testimonials'}
            aria-pressed={playing && !reduced}
            disabled={reduced}
          >
            {playing && !reduced ? <Pause size={15} /> : <Play size={15} />}
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next testimonial">
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className="testimonial-stage" aria-live="polite">
        <blockquote key={active.name}>{active.quote}</blockquote>
        <div className="testimonial-byline" key={`${active.name}-byline`}>
          <span className="testimonial-avatar">{active.initials}</span>
          <span>
            <b>{active.name}</b>
            <small>{active.role}</small>
          </span>
        </div>
      </div>

      <div className="testimonial-dots" role="group" aria-label="Choose a testimonial">
        {testimonials.map((item, dotIndex) => (
          <button
            key={item.name}
            type="button"
            className={dotIndex === index ? 'is-active' : ''}
            aria-label={`Show testimonial by ${item.name}`}
            aria-pressed={dotIndex === index}
            onClick={() => setIndex(dotIndex)}
          >
            <span />
          </button>
        ))}
      </div>
      <p className="testimonial-disclaimer">
        These quotes and people are fictional sample content, not real client testimonials.
      </p>
    </section>
  )
}
