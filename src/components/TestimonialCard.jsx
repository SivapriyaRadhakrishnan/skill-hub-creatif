function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
}

/** A single testimonial: quote + learner name and course. */
export default function TestimonialCard({ testimonial }) {
  const { quote, name, course, placeholder } = testimonial
  return (
    <figure className="text-center">
      <blockquote
        className={`text-lg leading-relaxed font-medium text-balance sm:text-2xl sm:leading-relaxed ${
          placeholder ? 'text-muted italic' : 'text-ink'
        }`}
      >
        “{quote}”
      </blockquote>
      <figcaption className="mt-8 flex items-center justify-center gap-4">
        <span className="grid size-12 place-items-center rounded-full bg-brand text-sm font-bold text-white">
          {initials(name)}
        </span>
        <span className="text-left">
          <span className="block font-bold text-ink">{name}</span>
          <span className="block text-sm text-muted">{course}</span>
        </span>
      </figcaption>
    </figure>
  )
}
