import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { hasFinePointer, prefersReducedMotion } from '../lib/motion'

/**
 * Desktop-only pointer polish: scoped cursor spotlight, magnetic primary CTAs
 * and a restrained 3D tilt with moving light on service cards. Touch and
 * reduced-motion users are never affected.
 */
export function MicroInteractions() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (prefersReducedMotion() || !hasFinePointer()) return

    const cleanups: (() => void)[] = []

    // Magnetic buttons: Contact Us / primary CTAs.
    const buttons = Array.from(
      document.querySelectorAll<HTMLElement>('.button-primary, .hero-cta, .cnav-cta, .cnav-contact'),
    )
    buttons.forEach(button => {
      const move = (event: PointerEvent) => {
        const rect = button.getBoundingClientRect()
        const x = (event.clientX - rect.left - rect.width / 2) / rect.width
        const y = (event.clientY - rect.top - rect.height / 2) / rect.height
        button.style.transform = `translate3d(${x * 7}px, ${y * 5}px, 0)`
      }
      const leave = () => {
        button.style.transform = ''
      }
      button.addEventListener('pointermove', move)
      button.addEventListener('pointerleave', leave)
      cleanups.push(() => {
        button.removeEventListener('pointermove', move)
        button.removeEventListener('pointerleave', leave)
        button.style.transform = ''
      })
    })

    // Service cards: subtle perspective tilt plus a moving light reflection.
    const cards = Array.from(document.querySelectorAll<HTMLElement>('.bento-service, .home-work-card, .process-bento-card, .rail-card, .rec-card, .project-card, .article-card'))
    cards.forEach(card => {
      card.style.transformStyle = 'preserve-3d'
      const move = (event: PointerEvent) => {
        const rect = card.getBoundingClientRect()
        const px = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1)
        const py = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1)
        const rotateY = (px - 0.5) * 7
        const rotateX = (0.5 - py) * 6
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`
        card.style.setProperty('--glare-x', `${px * 100}%`)
        card.style.setProperty('--glare-y', `${py * 100}%`)
      }
      const leave = () => {
        card.style.transform = ''
        card.style.removeProperty('--glare-x')
        card.style.removeProperty('--glare-y')
      }
      card.addEventListener('pointermove', move)
      card.addEventListener('pointerleave', leave)
      cleanups.push(() => {
        card.removeEventListener('pointermove', move)
        card.removeEventListener('pointerleave', leave)
        card.style.transform = ''
      })
    })

    // Cursor spotlight, limited to sections marked data-spotlight.
    const aura = document.createElement('div')
    aura.className = 'cursor-aura'
    aura.setAttribute('aria-hidden', 'true')
    document.body.append(aura)

    let frame = 0
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let targetX = x
    let targetY = y
    let overSpotlight = false

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX
      targetY = event.clientY
      const target = event.target
      overSpotlight =
        target instanceof Element && Boolean(target.closest('[data-spotlight]'))
      aura.classList.toggle('is-visible', overSpotlight)
    }
    const onLeave = () => aura.classList.remove('is-visible')
    const loop = () => {
      x += (targetX - x) * 0.12
      y += (targetY - y) * 0.12
      aura.style.transform = `translate3d(${x - 150}px, ${y - 150}px, 0)`
      frame = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    frame = requestAnimationFrame(loop)

    cleanups.push(() => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      aura.remove()
    })

    // Glowing custom cursor: a precise dot and a lagging, interactive ring.
    const dot = document.createElement('div')
    const ring = document.createElement('div')
    dot.className = 'cursor-dot'
    ring.className = 'cursor-ring'
    dot.setAttribute('aria-hidden', 'true')
    ring.setAttribute('aria-hidden', 'true')
    document.body.append(dot, ring)
    document.documentElement.classList.add('has-custom-cursor')

    let dotX = window.innerWidth / 2
    let dotY = window.innerHeight / 2
    let ringX = dotX
    let ringY = dotY
    let pointerX = dotX
    let pointerY = dotY
    let cursorFrame = 0
    let cursorVisible = false

    const onCursorMove = (event: PointerEvent) => {
      pointerX = event.clientX
      pointerY = event.clientY
      if (!cursorVisible) {
        dot.style.opacity = '1'
        ring.style.opacity = '1'
        cursorVisible = true
      }
      const target = event.target
      if (!(target instanceof Element)) return
      const interactive = target.closest(
        'a, button, [role="button"], summary, .tech-item, .faq-item > button, .industry-chips a',
      )
      const textField = target.closest('input, textarea, select, [contenteditable="true"]')
      ring.classList.toggle('is-active', Boolean(interactive))
      ring.classList.toggle('is-text', Boolean(textField))

      const footer = target.closest<HTMLElement>('.site-footer')
      if (footer) {
        const rect = footer.getBoundingClientRect()
        const x = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5
        const y = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5
        footer.style.setProperty('--wave-x', x.toFixed(3))
        footer.style.setProperty('--wave-y', y.toFixed(3))
      } else {
        const siteFooter = document.querySelector<HTMLElement>('.site-footer')
        siteFooter?.style.setProperty('--wave-x', '0')
        siteFooter?.style.setProperty('--wave-y', '0')
      }
    }
    const onCursorDown = () => ring.classList.add('is-press')
    const onCursorUp = () => ring.classList.remove('is-press')
    const onCursorLeave = () => {
      dot.style.opacity = '0'
      ring.style.opacity = '0'
      cursorVisible = false
      const footer = document.querySelector<HTMLElement>('.site-footer')
      footer?.style.setProperty('--wave-x', '0')
      footer?.style.setProperty('--wave-y', '0')
    }

    const cursorLoop = () => {
      dotX += (pointerX - dotX) * 0.55
      dotY += (pointerY - dotY) * 0.55
      ringX += (pointerX - ringX) * 0.16
      ringY += (pointerY - ringY) * 0.16
      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      cursorFrame = requestAnimationFrame(cursorLoop)
    }

    window.addEventListener('pointermove', onCursorMove, { passive: true })
    window.addEventListener('pointerdown', onCursorDown)
    window.addEventListener('pointerup', onCursorUp)
    document.addEventListener('pointerleave', onCursorLeave)
    cursorFrame = requestAnimationFrame(cursorLoop)

    cleanups.push(() => {
      cancelAnimationFrame(cursorFrame)
      window.removeEventListener('pointermove', onCursorMove)
      window.removeEventListener('pointerdown', onCursorDown)
      window.removeEventListener('pointerup', onCursorUp)
      document.removeEventListener('pointerleave', onCursorLeave)
      document.documentElement.classList.remove('has-custom-cursor')
      dot.remove()
      ring.remove()
    })

    // Media cards: a restrained perspective tilt to accompany the hover zoom.
    const tilts = Array.from(
      document.querySelectorAll<HTMLElement>('.journey-media, .industry-chip-media, .feature-media-frame, .process-bento-visual, .home-work-art, .rail-media'),
    )
    tilts.forEach(node => {
      node.classList.add('has-tilt')
      const move = (event: PointerEvent) => {
        const rect = node.getBoundingClientRect()
        const px = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1)
        const py = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1)
        node.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 3}deg) rotateY(${(px - 0.5) * 3.4}deg)`
      }
      const leave = () => {
        node.style.transform = ''
      }
      node.addEventListener('pointermove', move)
      node.addEventListener('pointerleave', leave)
      cleanups.push(() => {
        node.removeEventListener('pointermove', move)
        node.removeEventListener('pointerleave', leave)
        node.style.transform = ''
      })
    })

    return () => cleanups.forEach(cleanup => cleanup())
  }, [pathname])

  return null
}
