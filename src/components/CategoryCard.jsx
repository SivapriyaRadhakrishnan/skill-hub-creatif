import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Icon } from '../lib/icons'
import StatusBadge from './ui/StatusBadge'

const MotionLink = motion.create(Link)

/** Category tile with a consistent layout and an in-view entrance. */
export default function CategoryCard({ category, index = null }) {
  const upcoming = category.status === 'upcoming'

  return (
    <MotionLink
      to={category.to}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, delay: index == null ? 0 : (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={upcoming ? undefined : { y: -5 }}
      className={`group relative flex h-full min-h-[260px] flex-col rounded-2xl border bg-white p-6 shadow-[0_8px_28px_rgba(20,20,20,0.045)] transition-[border-color,box-shadow] duration-300 sm:p-7 ${
        upcoming
          ? 'border-neutral-200 bg-neutral-50/70'
          : 'border-neutral-200 hover:border-brand/45 hover:shadow-[0_16px_36px_rgba(20,20,20,0.09)]'
      }`}
    >
      <div className="flex items-start justify-between">
        <span className="grid size-14 place-items-center rounded-2xl bg-blush text-brand">
          <Icon name={category.icon} className="size-6" strokeWidth={1.8} aria-hidden="true" />
        </span>
        {index != null && (
          <span className="pt-1 text-sm font-semibold tracking-wide text-neutral-400 tabular-nums">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
      </div>

      <div className="mt-7 flex flex-1 flex-col">
        {upcoming && <StatusBadge status={category.status} className="mb-3 self-start px-2.5 py-1 text-[0.65rem]" />}
        <h3 className="text-lg font-bold tracking-tight text-ink sm:text-xl">{category.title}</h3>
        <p className="mt-2 flex-1 text-[0.94rem] leading-relaxed text-muted">{category.blurb}</p>
        <span className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold ${upcoming ? 'text-neutral-500' : 'text-brand'}`}>
          {upcoming ? 'Coming soon' : 'View programme'}
          {!upcoming && <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
        </span>
      </div>
    </MotionLink>
  )
}
