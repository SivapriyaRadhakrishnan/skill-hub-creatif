import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Clock, Users } from 'lucide-react'
import CourseThumbnail from './ui/CourseThumbnail'

/** Course listing card. Pass `reveal` to opt into GSAP staggered entrance. */
export default function CourseCard({ course, reveal = false, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`
  const to = `/courses/${course.slug}`
  return (
    <article
      data-reveal-item={reveal ? '' : undefined}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-[box-shadow,transform] duration-500 hover:-translate-y-1.5 hover:shadow-soft"
    >
      <CourseThumbnail course={course} />
      <div className="flex flex-1 flex-col p-7">
        <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-emerald-50 px-2.5 py-1 text-[0.7rem] font-semibold tracking-wider text-emerald-700 uppercase">
          <CheckCircle2 className="size-3.5" aria-hidden="true" />
          Available now
        </span>
        <Heading className="mt-4 text-xl font-bold tracking-tight">
          {/* stretched link makes the whole card clickable */}
          <Link to={to} className="after:absolute after:inset-0 after:content-['']">
            {course.title}
          </Link>
        </Heading>
        <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{course.summary}</p>

        <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 text-sm">
          <div className="flex items-center gap-2">
            <dt>
              <Clock className="size-4 text-brand" aria-label="Duration" />
            </dt>
            <dd className="font-semibold text-ink">{course.duration}</dd>
          </div>
          <div className="flex items-center gap-2">
            <dt>
              <Users className="size-4 text-brand" aria-label="Students" />
            </dt>
            <dd className="font-semibold text-ink">
              {course.students != null ? `${course.students.toLocaleString()} students` : 'Enrolments open'}
            </dd>
          </div>
        </dl>

        <span
          aria-hidden="true"
          className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-brand"
        >
          <span className="relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 group-hover:after:scale-x-100">
            Read More
          </span>
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  )
}
