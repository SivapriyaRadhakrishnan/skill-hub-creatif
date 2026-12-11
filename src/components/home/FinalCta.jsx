import { useRef } from 'react'
import { FINAL_CTA } from '../../data/site'
import { useScrollReveal } from '../../lib/motion'
import Button from '../ui/Button'

export default function FinalCta() {
  const ref = useRef(null)
  useScrollReveal(ref)
  return (
    <section ref={ref} aria-labelledby="cta-title" className="py-24 sm:py-32">
      <div className="container-x">
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-[2rem] bg-brand px-7 py-16 text-center text-white sm:px-12 sm:py-20"
        >
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div
              data-parallax="0.35"
              className="absolute -top-24 -left-24 size-80 rounded-full border-[40px] border-white/10"
            />
            <div
              data-parallax="0.2"
              className="absolute -right-20 -bottom-28 size-96 rounded-full border-[48px] border-white/10"
            />
          </div>
          <p className="text-xs font-semibold tracking-[0.28em] text-white/80 uppercase sm:text-sm">
            {FINAL_CTA.eyebrow}
          </p>
          <h2
            id="cta-title"
            className="mx-auto mt-5 max-w-3xl text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            {FINAL_CTA.title}
          </h2>
          <p className="mx-auto mt-6 w-full max-w-none whitespace-normal text-center text-base text-white/85 sm:text-lg lg:whitespace-nowrap">
            {FINAL_CTA.description}
          </p>
          <Button to={FINAL_CTA.cta.to} variant="light" size="lg" arrow className="mt-10">
            {FINAL_CTA.cta.label}
          </Button>
        </div>
      </div>
    </section>
  )
}
