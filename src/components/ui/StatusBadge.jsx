/** Small pill marking a course as Upcoming. Renders nothing for available courses. */
export default function StatusBadge({ status, className = '' }) {
  if (status !== 'upcoming') return null
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-blush px-3 py-1 text-[0.7rem] font-semibold tracking-wider text-brand uppercase ${className}`}
    >
      <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
      Upcoming
    </span>
  )
}
