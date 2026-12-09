import { Quote } from 'lucide-react'

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

/** One learner quote with an initials avatar when no profile image is supplied. */
export default function TestimonialCard({ testimonial }) {
  const { quote, name, course, placeholder } = testimonial

  return (
    <figure className="relative flex min-h-[330px] flex-col overflow-hidden rounded-[26px] border border-[#F0E6E8] bg-[linear-gradient(145deg,#FFFFFF_0%,#FFFFFF_58%,#FFF1F4_100%)] p-7 shadow-[0_10px_28px_rgb(245_27_53/0.07)] sm:min-h-[340px] sm:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,transparent_66%,rgb(245_27_53/0.045)_66%)]" />
      <Quote aria-hidden="true" className="relative z-10 size-10 fill-[#FAD9E0] text-[#FAD9E0] sm:size-12" />

      <blockquote
        className={`relative z-10 mt-3 text-[0.98rem] leading-[1.65] text-[#151515] sm:text-base ${
          placeholder ? 'text-[#64646A] italic' : 'font-medium'
        }`}
      >
        “{quote}”
      </blockquote>

      <figcaption className="relative z-10 mt-auto flex items-center gap-4 pt-7">
        <span className="grid size-14 shrink-0 place-items-center rounded-full border border-white bg-[#FFE7EC] text-sm font-bold tracking-wide text-[#F51B35] shadow-[0_3px_10px_rgb(245_27_53/0.08)]">
          {initials(name)}
        </span>
        <span aria-hidden="true" className="h-9 w-0.5 shrink-0 rounded-full bg-[#F51B35]" />
        <span className="min-w-0 text-left">
          <span className="block truncate text-[0.98rem] font-bold text-[#151515]">{name}</span>
          <span className="mt-0.5 block text-sm leading-snug text-[#77777D]">{course}</span>
        </span>
      </figcaption>
    </figure>
  )
}
