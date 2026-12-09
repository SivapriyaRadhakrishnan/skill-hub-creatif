import { useRef } from 'react'
import { CATEGORIES } from '../../data/courses'
import { useScrollReveal } from '../../lib/motion'
import TopCategoryCard from './TopCategoryCard'
import Button from '../ui/Button'

export default function TopCategories() {
  const ref = useRef(null)
  useScrollReveal(ref)
  return (
    <section ref={ref} aria-labelledby="categories-title" className="relative isolate bg-white py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_100%_0%,rgb(255_237_241/0.72),transparent_32%),radial-gradient(ellipse_at_0%_100%,rgb(255_240_243/0.66),transparent_30%)]" />
      <div className="container-x relative z-10">
        <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="max-w-[800px]">
            <p data-reveal className="mb-4 flex items-center gap-4 text-[0.7rem] font-bold tracking-[0.25em] text-[#171717] uppercase sm:text-xs">
              <span aria-hidden="true" className="h-0.5 w-10 rounded-full bg-[#F51B3B]" />
              Top Categories
            </p>
            <h2 id="categories-title" data-reveal className="text-[2rem] leading-[1.12] font-semibold tracking-[-0.035em] text-[#171717] text-balance sm:text-[2.25rem] lg:text-[2.375rem]">
              Explore what you can learn.
            </h2>
            <p data-reveal className="mt-4 max-w-[790px] text-[0.98rem] leading-relaxed text-[#606068] sm:text-base">
              From marketing and technology to entrepreneurship and AI-powered creative skills.
            </p>
          </div>
          <div data-reveal className="shrink-0 self-start md:self-center">
            <Button to="/courses" variant="outline" arrow className="h-12 border-[#F51B3B] px-7 text-[#171717] hover:border-[#F51B3B] hover:bg-[#FFF3F5]">
              View All Courses
            </Button>
          </div>
        </div>
        <div className="mt-10 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {CATEGORIES.map((c, i) => (
            <TopCategoryCard key={c.id} category={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
