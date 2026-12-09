import { useRef } from 'react'
import { COURSES } from '../../data/courses'
import { useScrollReveal } from '../../lib/motion'
import CourseCard from '../CourseCard'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'

export default function FeaturedCourses() {
  const ref = useRef(null)
  useScrollReveal(ref)
  return (
    <section ref={ref} aria-labelledby="featured-title" className="bg-neutral-50/70 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Featured Courses"
          title={<span id="featured-title">Programmes built for real careers.</span>}
          description="In-depth, expert-led programmes with practical projects at every step."
          action={
            <Button to="/courses" variant="outline" arrow>
              Browse Courses
            </Button>
          }
        />
        <div data-reveal-group className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {COURSES.map((c) => (
            <CourseCard key={c.slug} course={c} reveal />
          ))}
        </div>
      </div>
    </section>
  )
}
