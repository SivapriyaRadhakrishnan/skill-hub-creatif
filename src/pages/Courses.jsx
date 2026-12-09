import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, SearchX, X } from 'lucide-react'
import { COURSES, COURSE_FILTERS, UPCOMING } from '../data/courses'
import { EASE, useScrollReveal } from '../lib/motion'
import PageTransition from '../components/PageTransition'
import CourseCard from '../components/CourseCard'
import CategoryCard from '../components/CategoryCard'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import FinalCta from '../components/home/FinalCta'

const matches = (q, ...fields) => !q || fields.some((f) => f.toLowerCase().includes(q))

export default function Courses() {
  const ref = useRef(null)
  useScrollReveal(ref)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const q = query.trim().toLowerCase()

  const courses = useMemo(
    () =>
      COURSES.filter(
        (c) =>
          (filter === 'All' || c.category === filter) &&
          matches(q, c.title, c.category, c.summary),
      ),
    [q, filter],
  )
  const upcoming = useMemo(() => UPCOMING.filter((u) => matches(q, u.title, u.blurb)), [q])

  const reset = () => {
    setQuery('')
    setFilter('All')
  }

  return (
    <PageTransition title="Courses">
      <PageHeader
        eyebrow="Courses"
        title={
          <>
            Find the right course to <span className="text-brand">grow your skills.</span>
          </>
        }
        intro="Practical, expert-led programmes in entrepreneurship, technology and marketing — with AI-powered creative courses coming soon."
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative block w-full max-w-md">
            <span className="sr-only">Search courses</span>
            <Search className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses…"
              className="h-14 w-full rounded-full border border-line bg-white pr-12 pl-13 text-[0.95rem] shadow-sm transition-[border-color,box-shadow] outline-none placeholder:text-neutral-400 focus:border-brand focus:shadow-[0_0_0_4px_rgb(242_24_50/0.1)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-4 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-blush hover:text-brand"
              >
                <X className="size-4" />
              </button>
            )}
          </label>

          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {COURSE_FILTERS.map((f) => {
              const active = f === filter
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={active}
                  className={`relative h-11 rounded-full px-5 text-sm font-semibold transition-colors duration-300 ${
                    active ? 'text-white' : 'border border-line bg-white text-ink hover:border-brand hover:text-brand'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-brand"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">{f}</span>
                </button>
              )
            })}
          </div>
        </div>
      </PageHeader>

      <div ref={ref}>
        <section aria-labelledby="available-title" className="py-16 sm:py-20">
          <div className="container-x">
            <div className="mb-10 flex items-end justify-between gap-4">
              <h2 id="available-title" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Available Courses
              </h2>
              <p className="text-sm text-muted" aria-live="polite">
                {courses.length} {courses.length === 1 ? 'course' : 'courses'}
              </p>
            </div>

            <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {courses.map((c, i) => (
                  <motion.div
                    key={c.slug}
                    layout
                    initial={{ opacity: 0, y: 30, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE, delay: i * 0.06 } }}
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
                  >
                    <CourseCard course={c} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {courses.length === 0 && (
              <div className="flex flex-col items-center rounded-3xl border border-dashed border-line px-6 py-16 text-center">
                <SearchX className="size-10 text-neutral-300" aria-hidden="true" />
                <p className="mt-4 font-bold">No available courses match your search.</p>
                <p className="mt-1 text-sm text-muted">Try a different keyword or category.</p>
                <Button variant="outline" className="mt-6" onClick={reset}>
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        </section>

        <section id="upcoming" aria-labelledby="upcoming-title" className="bg-neutral-50/70 py-20 sm:py-28">
          <div className="container-x">
            <SectionHeading
              eyebrow="Coming Soon"
              title={<span id="upcoming-title">Upcoming AI courses.</span>}
              description="These courses are not open for enrolment yet. Get in touch to be notified when they launch."
              action={
                <Button to="/contact?subject=Upcoming%20AI%20courses" variant="outline" arrow>
                  Notify Me
                </Button>
              }
            />
            {upcoming.length > 0 ? (
              <div data-reveal-group className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {upcoming.map((u) => (
                  <CategoryCard
                    key={u.slug}
                    reveal
                    category={{ ...u, to: '/contact?subject=Upcoming%20AI%20courses' }}
                  />
                ))}
              </div>
            ) : (
              <p className="mt-12 text-muted">No upcoming courses match your search.</p>
            )}
          </div>
        </section>
      </div>

      <FinalCta />
    </PageTransition>
  )
}
