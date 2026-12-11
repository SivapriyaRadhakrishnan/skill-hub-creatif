import { Link } from 'react-router-dom'
import { SITE } from '../../data/site'
import businessLogo from '../../assets/images/nav-logo-business-school.png'

/** Creatif Business School wordmark. Links home. */
export default function Logo({ className = '', onClick, contained = false, enlarged = false }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${SITE.name} — home`}
      className={`inline-flex w-[180px] shrink-0 items-center ${contained ? 'h-full p-0' : ''} ${className}`}
    >
      <img
        src={businessLogo}
        alt="Creatif Business School"
        className={`block w-full object-contain ${contained ? 'h-full' : 'h-auto'} ${enlarged ? 'lg:scale-125' : ''}`}
      />
    </Link>
  )
}
