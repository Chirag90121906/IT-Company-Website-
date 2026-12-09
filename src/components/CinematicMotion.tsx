import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { prefersReducedMotion } from '../lib/motion'

/**
 * Scroll-driven storytelling accents: masked headings, clipped media,
 * staggered groups and a restrained parallax. Every animation is one-shot
 * and skipped entirely for reduced-motion users. GSAP is loaded on demand.
 */
export function CinematicMotion() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (prefersReducedMotion()) return
    let cancelled = false
    let cleanup: (() => void) | undefined

    const run = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ])
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)

      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('[data-cine="mask"]').forEach(element => {
          gsap.fromTo(
            element,
            { clipPath: 'inset(0 0 100% 0)', y: 26 },
            {
              clipPath: 'inset(0 0 0% 0)',
              y: 0,
              duration: 1.05,
              ease: 'power3.out',
              scrollTrigger: { trigger: element, start: 'top 86%', once: true },
            },
          )
        })

        gsap.utils.toArray<HTMLElement>('[data-cine="clip"]').forEach(element => {
          gsap.fromTo(
            element,
            { clipPath: 'inset(0 8% 0 8%)', scale: 1.04 },
            {
              clipPath: 'inset(0 0% 0 0)',
              scale: 1,
              duration: 1.15,
              ease: 'power2.out',
              scrollTrigger: { trigger: element, start: 'top 88%', once: true },
            },
          )
        })

        gsap.utils.toArray<HTMLElement>('[data-cine="stagger"]').forEach(group => {
          const items = group.querySelectorAll<HTMLElement>('[data-cine-item]')
          if (!items.length) return
          gsap.fromTo(
            items,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.09,
              ease: 'power3.out',
              scrollTrigger: { trigger: group, start: 'top 82%', once: true },
            },
          )
        })

        gsap.utils.toArray<HTMLElement>('[data-cine="parallax"]').forEach(element => {
          const parent = element.parentElement
          if (!parent) return
          const amount = Number(element.dataset.parallaxAmount ?? 5)
          gsap.fromTo(
            element,
            { yPercent: -amount },
            {
              yPercent: amount,
              ease: 'none',
              scrollTrigger: {
                trigger: parent,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            },
          )
        })

        const railTrack = document.querySelector<HTMLElement>('.rail-track')
        if (railTrack && window.innerWidth > 900) {
          gsap.fromTo(
            railTrack,
            { x: 0 },
            {
              x: -48,
              ease: 'none',
              scrollTrigger: { trigger: '.project-rail', start: 'top bottom', end: 'bottom top', scrub: 0.6 },
            },
          )
        }

        const timelineLine = document.querySelector<HTMLElement>('.process-scroll-line')
        if (timelineLine) {
          gsap.fromTo(
            timelineLine,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: { trigger: '.process-rail', start: 'top 82%', end: 'bottom 68%', scrub: 0.5 },
            },
          )
        }

        ScrollTrigger.refresh()
      })

      const refresh = () => ScrollTrigger.refresh()
      const refreshTimer = window.setTimeout(refresh, 350)
      window.addEventListener('load', refresh)
      cleanup = () => {
        window.clearTimeout(refreshTimer)
        window.removeEventListener('load', refresh)
        context.revert()
      }
    }

    void run()

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [pathname, hash])

  return null
}
