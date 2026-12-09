import { Link } from 'react-router-dom'
import { SITE } from '../../data/site'
import navLogo from '../../assets/images/nav-logo.png'

/** Créatif SkillHub wordmark. Links home. */
export default function Logo({ className = '', onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${SITE.name} — home`}
      className={`inline-flex w-44 items-center p-1 ${className}`}
    >
      <img
        src={navLogo}
        alt="Créatif Skill Hub"
        className="block h-auto w-full object-contain"
      />
    </Link>
  )
}
