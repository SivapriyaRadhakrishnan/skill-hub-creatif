import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { MENTORS } from '../../data/mentors'
import { EASE, useScrollReveal } from '../../lib/motion'
import Button from '../ui/Button'
import MentorCard from '../MentorCard'

function wrappedOffset(index, activeIndex, count) {
  let offset = index - activeIndex
  if (offset > Math.floor(count / 2)) offset -= count
  if (offset < -Math.floor(count / 2)) offset += count
  return offset
}

const POSITION_CLASSES = {
  '-2': 'hidden xl:block left-[calc(50%-365px)] xl:left-[calc(50%-405px)]',
  '-1': 'max-sm:hidden left-[calc(50%-145px)] xl:left-[calc(50%-205px)]',
  0: 'left-1/2',
  1: 'max-sm:hidden left-[calc(50%+145px)] xl:left-[calc(50%+205px)]',
  2: 'hidden xl:block left-[calc(50%+365px)] xl:left-[calc(50%+405px)]',
}

export default function Mentors() {
  const ref = useRef(null)
  const pointerStart = useRef(null)
  const [activeIndex, setActiveIndex] = useState(2)
  useScrollReveal(ref)

  const move = (step) => {
    setActiveIndex((current) => (current + step + MENTORS.length) % MENTORS.length)
  }

  const pointerDown = (event) => {
    pointerStart.current = event.clientX
  }

  const pointerUp = (event) => {
    if (pointerStart.current === null) return
    const delta = event.clientX - pointerStart.current
    pointerStart.current = null
    if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1)
  }

  return (
    <section ref={ref} aria-labelledby="mentors-title" className="relative isolate overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_88%_16%,rgb(255_231_237/0.75),transparent_32%),radial-gradient(ellipse_at_8%_80%,rgb(255_240_243/0.7),transparent_28%)]" />
      <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-48 w-full" viewBox="0 0 1440 180" preserveAspectRatio="none">
        <path d="M0 112 C185 38 350 170 560 142 C790 111 1002 136 1190 72 C1305 32 1375 14 1440 20 L1440 180 L0 180 Z" fill="#FFF4F6" />
      </svg>

      <div className="container-x relative z-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="max-w-[780px]">
            <p data-reveal className="mb-4 flex items-center gap-3 text-[0.68rem] font-bold tracking-[0.24em] text-[#171717] uppercase sm:text-xs">
              <span aria-hidden="true" className="h-0.5 w-8 rounded-full bg-[#FF1735]" />
              Meet Our Mentors
            </p>
            <h2 id="mentors-title" data-reveal className="text-[2rem] leading-[1.1] font-semibold tracking-[-0.04em] text-[#151515] text-balance sm:text-4xl lg:text-[2.6rem]">
              Learn from <span className="text-[#FF1735]">Industry Experts.</span>
            </h2>
            <p data-reveal className="mt-4 max-w-[700px] text-[0.96rem] leading-relaxed text-[#66666C] sm:text-base">
              Get guidance from experienced mentors who bring real industry knowledge, practical skills and learner-focused support.
            </p>
          </div>
          <div data-reveal className="shrink-0 self-start md:self-center">
            <Button href="#mentor-carousel" variant="outline" arrow className="h-11 border-[#FF1735] px-6 text-[#151515] hover:border-[#FF1735] hover:bg-[#FFF3F5]">
              View All Mentors
            </Button>
          </div>
        </div>

        <div
          id="mentor-carousel"
          className="relative mx-auto mt-10 h-[420px] w-full max-w-[1120px] touch-pan-y sm:mt-12 sm:h-[450px] lg:h-[480px]"
          role="region"
          aria-roledescription="carousel"
          aria-label="Our mentors"
          onPointerDown={pointerDown}
          onPointerUp={pointerUp}
          onPointerCancel={() => { pointerStart.current = null }}
        >
          {MENTORS.map((mentor, index) => {
            const offset = wrappedOffset(index, activeIndex, MENTORS.length)
            const distance = Math.abs(offset)
            const active = offset === 0

            // Keep the displayed cards mirrored around the active card. With
            // an even number of mentors, the opposite card sits three places
            // away and has no matching position on the other side.
            if (distance > 2) return null

            const size =
              distance === 0
                ? 'h-[390px] w-[min(292px,calc(100vw-3.5rem))] sm:h-[400px] sm:w-[280px] xl:h-[420px] xl:w-[300px]'
                : distance === 1
                  ? 'h-[345px] w-[225px] sm:h-[350px] sm:w-[220px] xl:h-[370px] xl:w-[250px]'
                  : 'h-[305px] w-[200px] xl:h-[330px] xl:w-[220px]'

            return (
              <motion.div
                key={mentor.id}
                className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-[left,width,height] duration-700 ${POSITION_CLASSES[offset]} ${size}`}
                animate={{
                  scale: active ? 1 : distance === 1 ? 0.92 : 0.84,
                  y: active ? 0 : distance === 1 ? 10 : 18,
                  opacity: distance === 2 ? 0.92 : 1,
                }}
                transition={{ duration: 0.65, ease: EASE }}
                style={{ zIndex: active ? 10 : distance === 1 ? 6 : 3 }}
              >
                <MentorCard mentor={mentor} number={index + 1} active={active} />
              </motion.div>
            )
          })}

          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous mentor"
            className="absolute top-1/2 left-0 z-20 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#171717]/15 bg-white text-[#171717] shadow-[0_8px_24px_rgb(23_23_23/0.1)] transition-all hover:border-[#FF1735] hover:text-[#FF1735] sm:left-1 sm:size-11"
          >
            <ArrowLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next mentor"
            className="absolute top-1/2 right-0 z-20 grid size-10 translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#FF1735] text-white shadow-[0_10px_26px_rgb(255_23_53/0.25)] transition-all hover:scale-105 hover:bg-[#E5122F] sm:right-1 sm:size-11"
          >
            <ArrowRight className="size-5" />
          </button>
        </div>

        <div className="mt-3 flex justify-center gap-2.5" aria-label="Choose a mentor">
          {MENTORS.map((mentor, index) => (
            <button
              key={mentor.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${mentor.name}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              className={`h-2.5 rounded-full transition-[width,background-color] duration-300 ${
                index === activeIndex ? 'w-7 bg-[#FF1735]' : 'w-2.5 bg-[#F7C8D1] hover:bg-[#FF1735]/55'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
