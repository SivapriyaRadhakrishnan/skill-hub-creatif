import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { TESTIMONIALS } from '../../data/testimonials'
import { useScrollReveal } from '../../lib/motion'
import TestimonialCard from '../TestimonialCard'
import SectionHeading from '../ui/SectionHeading'

export default function Testimonials({ items = TESTIMONIALS }) {
  const ref = useRef(null)
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  useScrollReveal(ref)
  const count = items.length

  if (!count) return null

  const seekTo = (index) => {
    const target = (index + count) % count
    setActiveIndex(target)
    const marquee = trackRef.current
      ?.getAnimations()
      .find((animation) => animation.animationName === 'testimonial-marquee')
    if (marquee) marquee.currentTime = (target / count) * 70000
  }

  const arrowBtn =
    'grid size-12 place-items-center rounded-full border border-[#F51B35]/20 bg-white text-ink transition-colors hover:border-[#F51B35] hover:bg-[#F51B35] hover:text-white'

  return (
    <section ref={ref} aria-labelledby="testimonials-title" className="relative isolate overflow-hidden bg-white py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_100%_45%,rgb(255_239_243/0.66),transparent_28%),radial-gradient(ellipse_at_0%_80%,rgb(255_242_245/0.48),transparent_26%)]" />
      <div className="relative z-10">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Student Testimonials"
            title={<span id="testimonials-title">What our learners say.</span>}
          />
        </div>

        <div
          className="testimonial-marquee relative mt-14 w-full overflow-hidden py-3"
          role="region"
          aria-roledescription="carousel"
          aria-label="Student testimonials"
        >
          <motion.div ref={trackRef} className="testimonial-marquee-track flex w-max">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="testimonial-marquee-group flex shrink-0 gap-5 pr-5 sm:gap-6 sm:pr-6"
                aria-hidden={copy === 1 ? 'true' : undefined}
              >
                {items.map((item, index) => (
                  <div
                    key={item.id ?? index}
                    className="w-[85vw] shrink-0 sm:w-[calc((100vw-8rem)/2)] xl:w-[min(410px,calc((100vw-12rem)/3))]"
                  >
                    <TestimonialCard testimonial={item} />
                  </div>
                ))}
              </div>
            ))}
          </motion.div>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => seekTo(activeIndex - 1)}
                aria-label="Previous testimonial"
                className={`absolute top-1/2 left-3 z-20 -translate-y-1/2 ${arrowBtn}`}
              >
                <ArrowLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => seekTo(activeIndex + 1)}
                aria-label="Next testimonial"
                className={`absolute top-1/2 right-3 z-20 -translate-y-1/2 border-[#F51B35] bg-[#F51B35] text-white hover:bg-[#D9142D] ${arrowBtn}`}
              >
                <ArrowRight className="size-5" />
              </button>
            </>
          )}
        </div>

        {count > 1 && (
          <div className="mt-5 flex justify-center gap-2" aria-label="Choose a testimonial">
            {items.map((item, index) => (
              <button
                key={item.id ?? index}
                type="button"
                onClick={() => seekTo(index)}
                aria-label={`Show testimonial ${index + 1}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-[width,background-color] duration-300 ${
                  index === activeIndex ? 'w-7 bg-[#F51B35]' : 'w-2.5 bg-[#F8CBD4] hover:bg-[#F51B35]/55'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
