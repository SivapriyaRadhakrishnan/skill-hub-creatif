import { useRef } from 'react'
import { WHY } from '../../data/about'
import { Icon } from '../../lib/icons'
import { useScrollReveal } from '../../lib/motion'
import SectionHeading from '../ui/SectionHeading'

export default function WhyUs() {
  const ref = useRef(null)
  useScrollReveal(ref)
  return (
    <section
      ref={ref}
      aria-labelledby="why-title"
      className="relative isolate overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 -left-40 -z-10 size-[30rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(242_24_50/0.08),transparent)]"
      />
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow={WHY.eyebrow}
            title={<span id="why-title">{WHY.title}</span>}
            description={WHY.description}
          />
        </div>

        <ul data-reveal-group className="grid gap-5 sm:grid-cols-2">
          {WHY.items.map((item, i) => {
            return (
              <li
                key={item.title}
                data-reveal-item
                className={`group rounded-3xl border border-line bg-white p-8 transition-[border-color,box-shadow] duration-500 hover:border-brand/30 hover:shadow-soft ${
                  i % 2 === 1 ? 'sm:mt-10 sm:-mb-10' : ''
                }`}
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-blush text-brand transition-[background-color,color,transform] duration-500 group-hover:-rotate-6 group-hover:bg-brand group-hover:text-white">
                  <Icon name={item.icon} className="size-6" strokeWidth={1.8} />
                </span>
                <h3 className="mt-8 text-lg font-bold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
