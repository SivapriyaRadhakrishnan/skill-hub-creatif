import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { TESTIMONIALS } from '../../data/testimonials'
import { EASE, useScrollReveal } from '../../lib/motion'
import TestimonialCard from '../TestimonialCard'
import SectionHeading from '../ui/SectionHeading'

export default function Testimonials({ items = TESTIMONIALS }) {
  const ref = useRef(null)
  useScrollReveal(ref)
  const reduce = useReducedMotion()
  const [[index, dir], setState] = useState([0, 1])
  const [paused, setPaused] = useState(false)
  const count = items.length

  const go = useCallback((step) => setState(([i]) => [(i + step + count) % count, step]), [count])

  useEffect(() => {
    if (reduce || paused || count < 2) return undefined
    const t = setInterval(() => go(1), 7000)
    return () => clearInterval(t)
  }, [reduce, paused, go, count])

  if (!count) return null

  const arrowBtn =
    'grid size-12 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white'

  return (
    <section ref={ref} aria-labelledby="testimonials-title" className="bg-neutral-50/70 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Student Testimonials"
          title={<span id="testimonials-title">What our learners say.</span>}
        />

        <div
          data-reveal
          className="relative mx-auto mt-14 max-w-4xl"
          role="region"
          aria-roledescription="carousel"
          aria-label="Student testimonials"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-white px-7 py-12 shadow-soft sm:px-14 sm:py-16">
            <Quote aria-hidden="true" className="absolute top-8 left-8 size-16 fill-blush text-blush sm:size-20" />
            <div className="relative min-h-[15rem] sm:min-h-[12rem]" aria-live="polite">
              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <motion.div
                  key={index}
                  custom={dir}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 48, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -48, filter: 'blur(6px)' }}
                  transition={{ duration: 0.55, ease: EASE }}
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${count}`}
                >
                  <TestimonialCard testimonial={items[index]} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {count > 1 && (
            <div className="mt-8 flex items-center justify-center gap-6">
              <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className={arrowBtn}>
                <ArrowLeft className="size-5" />
              </button>
              <div className="flex gap-2">
                {items.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setState(([cur]) => [i, i >= cur ? 1 : -1])}
                    aria-label={`Show testimonial ${i + 1}`}
                    aria-current={i === index ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      i === index ? 'w-8 bg-brand' : 'w-2 bg-neutral-300 hover:bg-neutral-400'
                    }`}
                  />
                ))}
              </div>
              <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className={arrowBtn}>
                <ArrowRight className="size-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
