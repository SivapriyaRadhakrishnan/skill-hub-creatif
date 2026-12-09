import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const EASE = [0.22, 1, 0.36, 1]
const NO_MOTION = '(prefers-reduced-motion: reduce)'
const MOTION = '(prefers-reduced-motion: no-preference)'

/**
 * Scroll-triggered reveals scoped to `ref`.
 *  - [data-reveal]            fades + rises into view individually
 *  - [data-reveal-group] > [data-reveal-item]   staggered entrance per group
 *  - [data-parallax="0.15"]   gentle vertical parallax (value = strength)
 * Does nothing when the user prefers reduced motion.
 */
export function useScrollReveal(ref) {
  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return undefined
    const mm = gsap.matchMedia()

    mm.add(MOTION, () => {
      gsap.utils.toArray(root.querySelectorAll('[data-reveal]')).forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 36,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      gsap.utils.toArray(root.querySelectorAll('[data-reveal-group]')).forEach((group) => {
        const items = group.querySelectorAll('[data-reveal-item]')
        if (!items.length) return
        gsap.from(items, {
          opacity: 0,
          y: 48,
          duration: 0.85,
          ease: 'power3.out',
          stagger: 0.12,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: group, start: 'top 85%', once: true },
        })
      })

      gsap.utils.toArray(root.querySelectorAll('[data-parallax]')).forEach((el) => {
        const strength = parseFloat(el.dataset.parallax) || 0.12
        gsap.fromTo(
          el,
          { yPercent: -strength * 50 },
          {
            yPercent: strength * 50,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })
    })

    return () => mm.revert()
  }, [ref])
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia(NO_MOTION).matches
}
