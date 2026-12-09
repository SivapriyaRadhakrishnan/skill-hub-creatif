import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { HERO } from '../../data/site'
import { EASE } from '../../lib/motion'
import studentsCutout from '../../assets/images/hero-students-cutout.png'

const enter = (delay, y = 18) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, ease: EASE, delay },
})

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate min-h-svh bg-white text-[#171717] lg:h-svh lg:min-h-[820px]"
    >
      {/* Soft blush accents and the delicate dots that frame the hero copy. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -top-52 -left-52 size-[34rem] rounded-full bg-[radial-gradient(circle,#FFF0F2_0%,rgb(255_240_242/0.72)_42%,transparent_72%)] sm:-top-64 sm:-left-48 sm:size-[42rem]" />
        <div className="absolute -right-52 bottom-[-13rem] size-[38rem] rounded-full border border-[#F21832]/[0.08] bg-[radial-gradient(circle_at_45%_42%,#FFF0F2_0%,rgb(255_240_242/0.72)_46%,transparent_72%)] sm:-right-56 sm:bottom-[-17rem] sm:size-[48rem]" />
        <div className="absolute right-[8%] top-[25%] size-14 opacity-60 sm:right-[11%] sm:top-[26%] sm:size-[4.5rem] bg-[radial-gradient(circle,#F21832_1px,transparent_1.25px)] bg-[length:9px_9px]" />
        <div className="absolute top-[42%] left-[8%] flex -rotate-[18deg] gap-1.5 sm:left-[10%]">
          <span className="h-2.5 w-1 rounded-full bg-[#F21832]" />
          <span className="mt-2 h-2 w-1 rounded-full bg-[#F21832]/75" />
          <span className="mt-4 h-1.5 w-1 rounded-full bg-[#F21832]/55" />
        </div>
        <svg className="absolute inset-x-0 bottom-0 h-44 w-full" viewBox="0 0 1440 180" preserveAspectRatio="none">
          <path d="M0 58 C210 8 360 72 570 76 C850 82 1050 46 1440 112 L1440 180 L0 180 Z" fill="#FFF0F2" />
        </svg>
      </div>

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-44 w-full"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
      >
        <path d="M0 58 C210 8 360 72 570 76 C850 82 1050 46 1440 112" fill="none" stroke="#F21832" strokeOpacity="0.5" strokeWidth="2" />
      </svg>

      <div className="container-x relative z-20 flex min-h-svh flex-col items-center pt-28 pb-0 text-center sm:pt-32 lg:h-full lg:min-h-0 lg:pt-32">
        <motion.p
          {...enter(0.15, 12)}
          className="flex items-center justify-center gap-2.5 text-[0.62rem] font-bold tracking-[0.24em] text-[#171717]/80 uppercase sm:gap-4 sm:text-xs sm:tracking-[0.28em]"
        >
          {HERO.eyebrow.map((word, i) => (
            <span key={word} className="flex items-center gap-2.5 sm:gap-4">
              {i > 0 && <span className="size-1 rounded-full bg-[#F21832]" aria-hidden="true" />}
              {word}
            </span>
          ))}
        </motion.p>

        <h1
          id="hero-title"
          className="mx-auto mt-3 max-w-5xl text-[1.7rem] leading-[1.08] font-semibold tracking-[-0.04em] sm:mt-4 sm:text-4xl lg:text-5xl"
        >
          {HERO.headline.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.04em]">
              <motion.span
                className={`block ${i === 1 ? 'text-[#F21832]' : 'text-[#171717]'}`}
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.25 + i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          {...enter(0.65, 14)}
          className="mx-auto mt-3 max-w-[850px] text-[0.82rem] leading-[1.65] text-[#555555] sm:mt-4 sm:text-sm lg:text-[0.95rem]"
        >
          {HERO.description}
        </motion.p>

        <motion.div {...enter(0.82, 18)} className="mt-4 flex justify-center sm:mt-5">
          <Link
            to={HERO.cta.to}
            className="group inline-flex h-12 min-w-[11.5rem] items-center justify-center gap-2.5 rounded-full bg-[#F21832] px-7 text-sm font-semibold text-white shadow-[0_8px_22px_-10px_rgb(242_24_50/0.65)] transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#d10f27] hover:shadow-[0_12px_26px_-10px_rgb(242_24_50/0.7)] active:translate-y-0 sm:h-[3.25rem] sm:min-w-[12.5rem] sm:text-base"
          >
            {HERO.cta.label}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        <div className="relative z-10 mt-3 flex h-[42svh] min-h-[240px] w-[calc(100%+2.5rem)] shrink-0 items-end justify-center sm:w-[calc(100%+4rem)] lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:h-auto lg:min-h-0 lg:w-full">
          <motion.img
            src={studentsCutout}
            alt="Four students in business attire collaborating around a laptop"
            fetchPriority="high"
            decoding="async"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.2 }}
            className="block h-full w-full max-w-[1120px] shrink-0 object-contain object-bottom drop-shadow-[0_8px_10px_rgb(23_23_23/0.08)] lg:h-auto lg:w-[min(80vw,1120px)]"
          />
        </div>
      </div>
    </section>
  )
}
