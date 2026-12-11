import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ABOUT, WHY } from '../data/about'
import { Icon } from '../lib/icons'
import { EASE, useScrollReveal } from '../lib/motion'
import PageTransition from '../components/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import FinalCta from '../components/home/FinalCta'

/** Image with gentle GSAP parallax inside a rounded frame. */
function ParallaxImage({ src, alt, className = '' }) {
  return (
    <div className={`relative overflow-hidden rounded-[2rem] bg-blush ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        data-parallax="0.14"
        className="absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover"
      />
    </div>
  )
}

export default function About() {
  const ref = useRef(null)
  useScrollReveal(ref)
  const { header, whoWeAre, mission, vision, approach, career } = ABOUT

  return (
    <PageTransition title="About Us">
      <div ref={ref}>
        {/* Header */}
        <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-32 -z-10 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(242_24_50/0.12),transparent)] blur-2xl"
          />
          <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
                className="eyebrow mb-6"
              >
                {header.eyebrow}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.18 }}
                className="text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] text-balance sm:text-5xl lg:text-6xl"
              >
                About Creatif <span className="text-brand">Business School.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
                className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
              >
                {header.intro}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.4 }}
                className="mt-10"
              >
                <Button to="/courses" size="lg" arrow>
                  Explore Courses
                </Button>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
            >
              <ParallaxImage src={header.image} alt={header.imageAlt} className="aspect-[4/5] shadow-soft lg:aspect-[5/6]" />
            </motion.div>
          </div>
        </section>

        {/* Who we are */}
        <section aria-labelledby="who-title" className="bg-neutral-50/70 py-24 sm:py-32">
          <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div data-reveal className="order-2 lg:order-1">
              <ParallaxImage src={whoWeAre.image} alt={whoWeAre.imageAlt} className="aspect-[4/5]" />
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeading eyebrow={whoWeAre.eyebrow} title={<span id="who-title">{whoWeAre.title}</span>} />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
                {whoWeAre.paragraphs.map((p) => (
                  <p key={p} data-reveal>
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mission & vision */}
        <section aria-label="Mission and vision" className="py-24 sm:py-32">
          <div data-reveal-group className="container-x grid gap-6 md:grid-cols-2">
            {[mission, vision].map((item, i) => (
              <article
                key={item.title}
                data-reveal-item
                className={`relative isolate overflow-hidden rounded-[2rem] p-9 sm:p-12 ${
                  i === 0 ? 'bg-brand text-white' : 'bg-ink text-white'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-16 -bottom-16 -z-10 size-64 rounded-full border-[36px] border-white/10"
                />
                <span className="grid size-14 place-items-center rounded-2xl bg-white/15">
                  <Icon name={item.icon} className="size-6" aria-hidden="true" />
                </span>
                <h2 className="mt-10 text-sm font-bold tracking-[0.24em] text-white/75 uppercase">{item.title}</h2>
                <p className="mt-4 text-2xl leading-snug font-bold tracking-tight text-balance sm:text-3xl">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Learning approach */}
        <section aria-labelledby="approach-title" className="bg-neutral-50/70 py-24 sm:py-32">
          <div className="container-x">
            <SectionHeading
              align="center"
              eyebrow={approach.eyebrow}
              title={<span id="approach-title">{approach.title}</span>}
              description={approach.description}
            />
            <ol data-reveal-group className="relative mt-16 grid gap-6 md:grid-cols-3">
              <span
                aria-hidden="true"
                className="absolute top-12 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-brand/0 via-brand/40 to-brand/0 md:block"
              />
              {approach.steps.map((step, i) => (
                <li
                  key={step.title}
                  data-reveal-item
                  className="group relative rounded-3xl border border-line bg-white p-8 text-center transition-[box-shadow,transform] duration-500 hover:-translate-y-1.5 hover:shadow-soft"
                >
                  <span className="relative mx-auto grid size-16 place-items-center rounded-full bg-brand text-white shadow-brand transition-transform duration-500 group-hover:scale-110">
                    <Icon name={step.icon} className="size-6" aria-hidden="true" />
                  </span>
                  <p className="mt-6 text-xs font-semibold tracking-[0.24em] text-brand uppercase">Step {i + 1}</p>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight">{step.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Practical & career-focused */}
        <section aria-labelledby="career-title" className="py-24 sm:py-32">
          <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <SectionHeading eyebrow={career.eyebrow} title={<span id="career-title">{career.title}</span>} />
              {career.paragraphs.map((p) => (
                <p key={p} data-reveal className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
                  {p}
                </p>
              ))}
              <ul data-reveal-group className="mt-10 grid gap-4 sm:grid-cols-2">
                {WHY.items.map((item) => (
                  <li key={item.title} data-reveal-item className="flex gap-4 rounded-2xl border border-line p-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-blush text-brand">
                      <Icon name={item.icon} className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-bold">{item.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted">{item.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {career.images.map((img, i) => (
                <div key={img.src} data-reveal className={i === 1 ? 'mt-12 sm:mt-20' : ''}>
                  <ParallaxImage src={img.src} alt={img.alt} className="aspect-[3/4]" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <FinalCta />
    </PageTransition>
  )
}
