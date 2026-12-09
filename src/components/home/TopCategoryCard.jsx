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
      className="group relative flex h-full min-h-[326px] flex-col rounded-[24px] border border-[#F7DDE3] bg-white p-7 shadow-[0_8px_24px_rgb(245_27_59/0.055)] transition-[border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#F51B3B]/45 hover:shadow-[0_16px_34px_rgb(245_27_59/0.11)] sm:min-h-[332px] sm:p-8"
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(145deg,#FFFFFF_0%,#FFFAFB_54%,#FFF0F3_100%)] opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(145deg,transparent_63%,rgb(245_27_59/0.045)_63%)]" />

      <span className="absolute top-7 right-7 grid size-10 place-items-center rounded-full bg-[#FFE3E9] text-[0.7rem] font-bold tracking-[0.02em] text-[#171717] tabular-nums before:absolute before:top-1/2 before:right-full before:mr-2 before:h-px before:w-12 before:-translate-y-1/2 before:bg-[#D6D2D3] before:content-[''] after:absolute after:top-1/2 after:right-[calc(100%+0.35rem)] after:size-2 after:-translate-y-1/2 after:rounded-full after:bg-[#F51B3B] after:content-[''] sm:top-8 sm:right-8">
        {String(index + 1).padStart(2, '0')}
      </span>

      <h3 className="relative z-10 max-w-[82%] text-[1.55rem] leading-[1.04] font-bold tracking-[-0.035em] uppercase text-[#171717] sm:text-[1.7rem] lg:text-[1.75rem]">
        <span className="block text-[#F51B3B]">{firstWord}</span>
        <span className="mt-1 block">{remainingWords.join(' ')}</span>
      </h3>

      <span aria-hidden="true" className="relative z-10 mt-5 h-0.5 w-12 rounded-full bg-[#F51B3B]" />

      <p className="relative z-10 mt-4 max-w-[30rem] pr-4 text-[0.94rem] leading-[1.6] text-[#55575E]">
        {category.blurb}
      </p>

      <div className="relative z-10 mt-auto flex min-h-12 items-end justify-between pt-7">
        {isUpcoming ? (
          <StatusBadge status="upcoming" className="bg-[#FFE3E9] px-3 py-1 text-[0.68rem] text-[#F51B3B]" />
        ) : (
          <span className="text-sm font-semibold text-[#171717] transition-colors duration-300 group-hover:text-[#F51B3B]">
            View programme
          </span>
        )}

        <span
          aria-hidden="true"
          className="grid size-12 shrink-0 place-items-center rounded-full border border-[#F51B3B]/55 bg-white/80 text-[#F51B3B] transition-[color,background-color,border-color,transform] duration-300 group-hover:translate-x-0.5 group-hover:border-[#F51B3B] group-hover:bg-[#F51B3B] group-hover:text-white"
        >
          <ArrowRight className="size-5" />
        </span>
      </div>
    </MotionLink>
  )
}
