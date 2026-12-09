import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  BarChart3,
  BookOpenCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  GraduationCap,
  ListChecks,
  UserRound,
  Users,
} from 'lucide-react'
import { COURSES, getCourse } from '../data/courses'
import { EASE, useScrollReveal } from '../lib/motion'
import PageTransition from '../components/PageTransition'
import CourseCard from '../components/CourseCard'
import CourseThumbnail from '../components/ui/CourseThumbnail'
import PendingBlock from '../components/ui/PendingBlock'
import Button from '../components/ui/Button'
import NotFound from './NotFound'

const TBA = 'To be announced'

function enquiryLink(course, subject = 'Enrolment') {
  return `/contact?subject=${encodeURIComponent(`${subject}: ${course.title}`)}`
}

function Breadcrumb({ course }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link to="/" className="hover:text-brand">
            Home
          </Link>
        </li>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <li>
          <Link to="/courses" className="hover:text-brand">
            Courses
          </Link>
        </li>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <li aria-current="page" className="font-semibold text-ink">
          {course.title}
        </li>
      </ol>
    </nav>
  )
}

function Block({ id, icon: IconCmp, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} data-reveal className="border-t border-line pt-12">
      <h2 id={`${id}-title`} className="flex items-center gap-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
        <span className="grid size-11 place-items-center rounded-2xl bg-blush text-brand">
          <IconCmp className="size-5" aria-hidden="true" />
        </span>
        {title}
      </h2>
      <div className="mt-7">{children}</div>
    </section>
  )
}

export default function CourseDetails() {
  const { slug } = useParams()
  const course = getCourse(slug)
  const ref = useRef(null)
  useScrollReveal(ref)

  if (!course) return <NotFound />

  const related = COURSES.filter((c) => c.slug !== course.slug)
  const facts = [
    { icon: Clock, label: 'Duration', value: course.duration },
    { icon: BarChart3, label: 'Level', value: course.level ?? TBA },
    {
      icon: Users,
      label: 'Students',
      value: course.students != null ? `${course.students.toLocaleString()} enrolled` : 'Enrolments open',
    },
    { icon: CheckCircle2, label: 'Availability', value: 'Available now' },
  ]

  return (
    <PageTransition title={course.title}>
      <div ref={ref}>
        {/* Header */}
        <section className="relative isolate overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-32 -z-10 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(242_24_50/0.12),transparent)] blur-2xl"
          />
          <div className="container-x">
            <Breadcrumb course={course} />
            <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
                  className="eyebrow mb-6"
                >
                  {course.category}
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.18 }}
                  className="text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] sm:text-5xl lg:text-6xl"
                >
                  {course.title}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.28 }}
                  className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
                >
                  {course.summary}
                </motion.p>
                <motion.ul
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.36 }}
                  className="mt-8 flex flex-wrap gap-3"
                >
                  <li className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold">
                    <Clock className="size-4 text-brand" aria-hidden="true" /> {course.duration}
                  </li>
                  <li className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                    <CheckCircle2 className="size-4" aria-hidden="true" /> Available now
                  </li>
                </motion.ul>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.44 }}
                  className="mt-10 flex flex-wrap gap-4"
                >
                  <Button to={enquiryLink(course)} size="lg" arrow>
                    Enroll Now
                  </Button>
                  <Button to="#curriculum" variant="outline" size="lg">
                    View Curriculum
                  </Button>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
                className="group"
              >
                <CourseThumbnail course={course} large parallax={false} className="shadow-soft" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Body */}
        <div className="container-x grid gap-14 pb-24 lg:grid-cols-[1fr_22rem] lg:gap-16 sm:pb-32">
          <div className="space-y-14">
            <Block id="overview" icon={BookOpenCheck} title="Course Description">
              <div className="space-y-4 text-base leading-relaxed text-muted sm:text-lg">
                {course.description.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Block>

            <Block id="outcomes" icon={GraduationCap} title="What You'll Learn">
              {course.outcomes.length ? (
                <ul className="grid gap-4 sm:grid-cols-2">
                  {course.outcomes.map((o) => (
                    <li key={o} className="flex gap-3 text-[0.95rem] leading-relaxed">
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                      {o}
                    </li>
                  ))}
                </ul>
              ) : (
                <PendingBlock
                  title="Learning outcomes coming soon"
                  text="The detailed learning outcomes for this course will be published shortly."
                />
              )}
            </Block>

            <Block id="curriculum" icon={ListChecks} title="Curriculum">
              {course.curriculum.length ? (
                <ol className="space-y-3">
                  {course.curriculum.map((m, i) => (
                    <li key={m.title} className="rounded-2xl border border-line p-5">
                      <p className="font-bold">
                        <span className="mr-3 text-brand tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                        {m.title}
                      </p>
                      {m.topics?.length > 0 && (
                        <ul className="mt-3 list-disc space-y-1 pl-12 text-sm text-muted">
                          {m.topics.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ol>
              ) : (
                <PendingBlock
                  title="Curriculum details coming soon"
                  text="Contact us to request the full syllabus for this course."
                  cta={{ label: 'Request Syllabus', to: enquiryLink(course, 'Syllabus request') }}
                />
              )}
            </Block>

            <Block id="instructor" icon={UserRound} title="Instructor">
              {course.instructors.length ? (
                <ul className="grid gap-5 sm:grid-cols-2">
                  {course.instructors.map((p) => (
                    <li key={p.name} className="flex gap-4 rounded-2xl border border-line p-5">
                      {p.photo ? (
                        <img src={p.photo} alt="" className="size-16 rounded-2xl object-cover" />
                      ) : (
                        <span className="grid size-16 place-items-center rounded-2xl bg-blush text-brand">
                          <UserRound className="size-6" aria-hidden="true" />
                        </span>
                      )}
                      <div>
                        <p className="font-bold">{p.name}</p>
                        <p className="text-sm text-brand">{p.role}</p>
                        {p.bio && <p className="mt-2 text-sm text-muted">{p.bio}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <PendingBlock
                  title="Instructor details to be announced"
                  text="Our expert-led sessions are delivered by industry practitioners. Instructor profiles will be added here."
                />
              )}
            </Block>
          </div>

          {/* Summary / enrolment card */}
          <aside className="lg:sticky lg:top-28 lg:self-start" aria-label="Course summary">
            <div data-reveal className="rounded-3xl border border-line bg-white p-7 shadow-soft">
              <p className="text-sm font-semibold tracking-[0.18em] text-muted uppercase">Course Details</p>
              <dl className="mt-6 divide-y divide-line">
                {facts.map(({ icon: IconCmp, label, value }) => (
                  <div key={label} className="flex items-center justify-between gap-4 py-3.5 text-sm">
                    <dt className="flex items-center gap-2.5 text-muted">
                      <IconCmp className="size-4 text-brand" aria-hidden="true" />
                      {label}
                    </dt>
                    <dd className={`text-right font-semibold ${value === TBA ? 'text-muted italic' : 'text-ink'}`}>
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <Button to={enquiryLink(course)} arrow className="mt-7 w-full" size="lg">
                Enroll Now
              </Button>
              <p className="mt-4 text-center text-xs text-muted">
                Questions?{' '}
                <Link to={enquiryLink(course, 'Question')} className="font-semibold text-brand hover:underline">
                  Talk to our team
                </Link>
              </p>
            </div>
          </aside>
        </div>

        {/* Enrolment CTA */}
        <section className="pb-24 sm:pb-32">
          <div className="container-x">
            <div
              data-reveal
              className="relative isolate flex flex-col items-start gap-8 overflow-hidden rounded-[2rem] bg-ink px-7 py-12 text-white sm:px-12 lg:flex-row lg:items-center lg:justify-between lg:py-14"
            >
              <div
                aria-hidden="true"
                className="absolute -top-32 -right-24 -z-10 size-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(242_24_50/0.45),transparent)]"
              />
              <div>
                <p className="text-xs font-semibold tracking-[0.28em] text-white/70 uppercase">Ready to start?</p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Enroll in {course.title} today.
                </h2>
                <p className="mt-3 text-white/70">
                  {course.duration} · Talk to our team about the next batch.
                </p>
              </div>
              <Button to={enquiryLink(course)} size="lg" arrow className="shrink-0">
                Enroll Now
              </Button>
            </div>
          </div>
        </section>

        {/* Related */}
        <section aria-labelledby="related-title" className="bg-neutral-50/70 py-24 sm:py-28">
          <div className="container-x">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <h2 id="related-title" data-reveal className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Related Courses
              </h2>
              <div data-reveal>
                <Button to="/courses" variant="outline" arrow>
                  All Courses
                </Button>
              </div>
            </div>
            <div data-reveal-group className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((c) => (
                <CourseCard key={c.slug} course={c} reveal />
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
