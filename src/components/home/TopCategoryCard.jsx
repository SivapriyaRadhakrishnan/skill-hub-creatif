import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import StatusBadge from '../ui/StatusBadge'

const MotionLink = motion.create(Link)

export default function TopCategoryCard({ category, index }) {
  const [firstWord, ...remainingWords] = category.title.split(' ')
  const isUpcoming = category.status === 'upcoming'

  return (
    <MotionLink
      to={category.to}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5, transition: { duration: 0.3 } }}
      className="group relative flex h-full min-h-[320px] flex-col rounded-[24px] border border-[#EAEAEA] bg-white p-7 shadow-[0_6px_24px_rgb(23_23_23/0.035)] transition-[border-color,box-shadow] duration-300 hover:border-[#F21832]/45 hover:shadow-[0_14px_34px_rgb(23_23_23/0.075)] sm:min-h-[340px] sm:p-8"
    >
      <span className="absolute top-7 right-7 grid size-10 place-items-center rounded-full border border-[#EAEAEA] bg-white text-[0.7rem] font-semibold tracking-[0.08em] text-[#777777] tabular-nums sm:top-8 sm:right-8">
        {String(index + 1).padStart(2, '0')}
      </span>

      <h3 className="max-w-[85%] text-[1.8rem] leading-[1.02] font-extrabold tracking-[-0.045em] uppercase text-[#171717] sm:text-[2rem] lg:text-[2.125rem]">
        <span className="block text-[#F21832]">{firstWord}</span>
        <span className="mt-1 block">{remainingWords.join(' ')}</span>
      </h3>

      <span aria-hidden="true" className="mt-6 h-0.5 w-12 rounded-full bg-[#F21832]" />

      <p className="mt-5 max-w-[30rem] pr-4 text-[0.94rem] leading-relaxed text-[#777777]">
        {category.blurb}
      </p>

      <div className="mt-auto flex min-h-12 items-end justify-between pt-7">
        {isUpcoming ? (
          <StatusBadge status="upcoming" className="px-2.5 py-1 text-[0.65rem]" />
        ) : (
          <span className="text-sm font-semibold text-[#171717] transition-colors duration-300 group-hover:text-[#F21832]">
            View programme
          </span>
        )}

        <span
          aria-hidden="true"
          className="grid size-12 shrink-0 place-items-center rounded-full border border-[#F21832]/35 bg-white text-[#F21832] transition-[color,background-color,border-color,transform] duration-300 group-hover:translate-x-0.5 group-hover:border-[#F21832] group-hover:bg-[#F21832] group-hover:text-white"
        >
          <ArrowRight className="size-5" />
        </span>
      </div>
    </MotionLink>
  )
}
