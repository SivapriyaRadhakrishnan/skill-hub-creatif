import { useRef } from 'react'
import { CATEGORIES } from '../../data/courses'
import { useScrollReveal } from '../../lib/motion'
import TopCategoryCard from './TopCategoryCard'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'

export default function TopCategories() {
  const ref = useRef(null)
  useScrollReveal(ref)
  return (
    <section ref={ref} aria-labelledby="categories-title" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Top Categories"
          title={<span id="categories-title">Explore what you can learn.</span>}
          description="From marketing and technology to entrepreneurship and AI-powered creative skills."
          action={
            <Button to="/courses" variant="outline" arrow>
              View All Courses
            </Button>
          }
        />
        <div className="mt-12 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {CATEGORIES.map((c, i) => (
            <TopCategoryCard key={c.id} category={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
