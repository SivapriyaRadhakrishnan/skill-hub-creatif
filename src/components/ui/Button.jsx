import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const VARIANTS = {
  primary:
    'bg-brand text-white shadow-brand hover:bg-brand-dark hover:-translate-y-0.5 active:translate-y-0',
  outline:
    'border border-brand/40 bg-white text-ink hover:border-brand hover:bg-blush hover:-translate-y-0.5 active:translate-y-0',
  light: 'bg-white text-brand hover:bg-blush hover:-translate-y-0.5 active:translate-y-0',
  dark: 'bg-ink text-white hover:bg-black hover:-translate-y-0.5 active:translate-y-0',
}

const SIZES = {
  md: 'h-11 px-6 text-sm',
  lg: 'h-14 px-7 text-base sm:px-8',
}

/**
 * `to`   → internal route (react-router <Link>)
 * `href` → external / mailto / tel link (<a>)
 * neither → <button>
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  arrow = false,
  icon = null,
  className = '',
  children,
  type = 'button',
  ...rest
}) {
  const classes = `group inline-flex items-center justify-center gap-3 rounded-full font-semibold whitespace-nowrap transition-all duration-300 disabled:pointer-events-none disabled:opacity-60 ${VARIANTS[variant]} ${SIZES[size]} ${className}`
  const content = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-[1.1em] transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  )
}
