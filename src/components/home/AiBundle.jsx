import { useRef } from 'react'
import { Check, Sparkles } from 'lucide-react'
import { AI_BUNDLE } from '../../data/courses'
import { useScrollReveal } from '../../lib/motion'
import Button from '../ui/Button'

export default function AiBundle() {
  const ref = useRef(null)
  useScrollReveal(ref)
  return (
    <section id="bundle" ref={ref} aria-labelledby="bundle-title" className="py-24 sm:py-32">
      <div className="container-x">
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-[2rem] bg-ink px-7 py-14 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20"
        >
          {/* glow */}
          <div
            aria-hidden="true"
            data-parallax="0.3"
            className="absolute -top-40 -right-32 -z-10 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(242_24_50/0.45),transparent)]"
          />
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <p className="eyebrow mb-6 text-white">
                <Sparkles className="size-4 text-brand" aria-hidden="true" />
                {AI_BUNDLE.eyebrow}
              </p>
              <h2
                id="bundle-title"
                className="text-3xl leading-[1.1] font-extrabold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]"
              >
                {AI_BUNDLE.title}
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
                {AI_BUNDLE.description}
              </p>
              <Button to={AI_BUNDLE.cta.to} size="lg" arrow className="mt-10">
                {AI_BUNDLE.cta.label}
              </Button>
            </div>

            <ol data-reveal-group className="grid gap-3">
              {AI_BUNDLE.courses.map((course, i) => (
                <li
                  key={course.title}
                  data-reveal-item
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 backdrop-blur-sm transition-colors duration-300 hover:border-brand/50 hover:bg-white/[0.07]"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold">
                    {i + 1}
                  </span>
                  <span className="flex-1 font-semibold">{course.title}</span>
                  {course.status === 'upcoming' ? (
                    <span className="rounded-full border border-white/20 px-2.5 py-0.5 text-[0.65rem] font-semibold tracking-wider text-white/80 uppercase">
                      Upcoming
                    </span>
                  ) : (
                    <Check className="size-5 text-brand" aria-label="Available now" />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
