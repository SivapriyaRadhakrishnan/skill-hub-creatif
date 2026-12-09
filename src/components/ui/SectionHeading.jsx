/** Eyebrow + title + optional description. Revealed on scroll via [data-reveal]. */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action = null,
  inverted = false,
}) {
  const centered = align === 'center'
  return (
    <div
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${
        centered ? 'items-center text-center md:flex-col md:items-center' : ''
      }`}
    >
      <div className={`max-w-2xl ${centered ? 'mx-auto' : ''}`}>
        {eyebrow && (
          <p data-reveal className={`eyebrow mb-5 ${centered ? 'justify-center' : ''} ${inverted ? 'text-white' : ''}`}>
            {eyebrow}
          </p>
        )}
        <h2
          data-reveal
          className={`text-3xl leading-[1.1] font-extrabold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] ${
            inverted ? 'text-white' : 'text-ink'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p data-reveal className={`mt-5 text-base leading-relaxed sm:text-lg ${inverted ? 'text-white/75' : 'text-muted'}`}>
            {description}
          </p>
        )}
      </div>
      {action && (
        <div data-reveal className="shrink-0">
          {action}
        </div>
      )}
    </div>
  )
}
