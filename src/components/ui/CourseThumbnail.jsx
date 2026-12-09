import { Icon } from '../../lib/icons'

// Visual themes for generated course thumbnails, assigned per course.
const THEMES = {
  'young-ceo': { bg: 'bg-ink', fg: 'text-white', accent: 'text-brand', ring: 'border-white/10' },
  'web-development': { bg: 'bg-brand', fg: 'text-white', accent: 'text-white/25', ring: 'border-white/20' },
  'modern-marketing': { bg: 'bg-blush', fg: 'text-ink', accent: 'text-brand/15', ring: 'border-brand/15' },
}
const FALLBACK = THEMES['young-ceo']

/** Branded course artwork. `large` is used on the course details page. */
export default function CourseThumbnail({ course, large = false, parallax = true, className = '' }) {
  const t = THEMES[course.slug] ?? FALLBACK
  return (
    <div
      role="img"
      aria-label={`${course.title} course thumbnail`}
      className={`relative overflow-hidden ${t.bg} ${t.fg} ${large ? 'aspect-[4/3] rounded-[2rem]' : 'aspect-[16/10]'} ${className}`}
    >
      <div data-parallax={parallax ? '0.25' : undefined} className="absolute -inset-y-10 inset-x-0">
        <div className={`absolute -right-10 -bottom-12 rounded-full ${t.ring} ${large ? 'size-[26rem] border-[44px]' : 'size-64 border-[28px]'}`} />
        <div className={`absolute top-8 -left-8 rounded-full ${t.ring} ${large ? 'size-48 border-[24px]' : 'size-32 border-[16px]'}`} />
        <Icon
          name={course.icon}
          aria-hidden="true"
          strokeWidth={1.25}
          className={`absolute top-1/2 right-8 -translate-y-1/2 ${t.accent} transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6 ${large ? 'size-64' : 'size-36'}`}
        />
      </div>
      <div className={`relative flex h-full flex-col justify-between ${large ? 'p-8 sm:p-10' : 'p-6'}`}>
        <span className="self-start rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">
          {course.category}
        </span>
        <p
          className={`max-w-[60%] leading-none font-extrabold tracking-tight ${large ? 'text-4xl sm:text-5xl' : 'text-3xl'}`}
        >
          {course.title}
        </p>
      </div>
    </div>
  )
}
