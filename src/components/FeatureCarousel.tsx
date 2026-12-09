import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { articles } from '../data/siteContent'

const featuredEntries = [
  {
    slug: 'ai-that-earns-its-place',
    image: '/images/editorial-ai.webp',
    alt: 'Engineer reviewing abstract AI model visualisations on glass displays in a dark studio',
  },
  {
    slug: 'cloud-cost-clarity',
    image: '/images/editorial-cloud.webp',
    alt: 'Engineer walking a data-centre corridor lit with soft green light',
  },
  {
    slug: 'designing-for-change',
    image: '/images/editorial-design.webp',
    alt: 'Designer sketching interface wireframes on a large glass wall at night',
  },
  {
    slug: 'security-as-a-team-practice',
    image: '/images/editorial-security.webp',
    alt: 'Analysts reviewing network topology on screens in a dark studio',
  },
]

const AUTOPLAY_MS = 7000

export function FeatureCarousel() {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(!reduced)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [inView, setInView] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const slides = useMemo(
    () =>
      featuredEntries.flatMap(entry => {
        const article = articles.find(item => item.slug === entry.slug)
        return article ? [{ ...entry, article }] : []
      }),
    [],
  )

  const slide = slides[index % slides.length]
  const autoplay = Boolean(playing && !reduced && !hovered && !focused && inView)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => setInView(entry.isIntersecting)),
      { threshold: 0.3 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!autoplay) return
    const timer = window.setTimeout(
      () => setIndex(current => (current + 1) % slides.length),
      AUTOPLAY_MS,
    )
    return () => window.clearTimeout(timer)
  }, [autoplay, index, slides.length])

  useEffect(() => {
    if (reduced) setPlaying(false)
  }, [reduced])

  const go = (direction: number) => {
    setIndex(current => (current + direction + slides.length) % slides.length)
  }

  if (!slide) return null

  return (
    <section
      ref={sectionRef}
      className={`feature-carousel section-pad ${autoplay ? 'is-autoplay' : ''}`}
      aria-labelledby="feature-carousel-title"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setFocused(false)
      }}
    >
      <div className="section-kicker">
        <span>FEATURED PERSPECTIVES</span>
        <span>ORIGINAL DEMONSTRATION ARTICLES</span>
      </div>

      <div className="feature-carousel-head">
        <h2 id="feature-carousel-title">
          Ideas worth
          <br />
          <em>exploring.</em>
        </h2>
        <div className="feature-controls" role="group" aria-label="Carousel controls">
          <button type="button" onClick={() => go(-1)} aria-label="Previous featured article">
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => setPlaying(value => !value)}
            aria-label={
              reduced
                ? 'Autoplay is unavailable when reduced motion is enabled'
                : playing
                  ? 'Pause article autoplay'
                  : 'Play article autoplay'
            }
            aria-pressed={playing && !reduced}
            disabled={Boolean(reduced)}
          >
            {playing && !reduced ? <Pause size={15} /> : <Play size={15} />}
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next featured article">
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className="feature-stage">
        <div className="feature-media-frame media-zoom media-zoom-subtle">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={slide.slug}
              className="feature-image"
              src={slide.image}
              alt={slide.alt}
              width={1392}
              height={752}
              loading="lazy"
              initial={reduced ? false : { opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.8, ease: [0.22, 0.8, 0.24, 1] }}
            />
          </AnimatePresence>
          <span className="feature-index">
            {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
          <span className="feature-chip">{slide.article.category.toUpperCase()}</span>
        </div>

        <div className="feature-copy" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.slug}
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -14 }}
              transition={{ duration: 0.5, ease: [0.22, 0.8, 0.24, 1] }}
            >
              <span className="eyebrow">
                {slide.article.category.toUpperCase()} · {slide.article.minutes}
              </span>
              <h3>{slide.article.title}</h3>
              <p>{slide.article.excerpt}</p>
              <Link className="button button-primary" to={`/blog/${slide.slug}`}>
                Explore more <ArrowUpRight size={16} />
              </Link>
            </motion.div>
          </AnimatePresence>

          <div className="feature-progress" role="group" aria-label="Choose a featured article">
            {slides.map((item, itemIndex) => (
              <button
                type="button"
                key={item.slug}
                className={`feature-dot ${itemIndex === index % slides.length ? 'is-active' : ''}`}
                aria-label={`Show article: ${item.article.title}`}
                aria-pressed={itemIndex === index % slides.length}
                onClick={() => setIndex(itemIndex)}
              >
                <span />
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="feature-note">
        Original fictional demonstration articles. Images are generated illustrations, not client work.
      </p>
    </section>
  )
}
