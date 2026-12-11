import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { COURSES, UPCOMING } from '../data/courses'
import { HELP_LINKS, SITE } from '../data/site'
import { useScrollReveal } from '../lib/motion'
import Logo from './ui/Logo'

function FooterHeading({ children }) {
  return <h2 className="mb-5 text-sm font-bold tracking-[0.18em] text-white uppercase">{children}</h2>
}

const linkClass = 'text-white/65 transition-colors duration-300 hover:text-white'

export default function Footer() {
  const ref = useRef(null)
  useScrollReveal(ref)

  return (
    <footer ref={ref} className="relative isolate overflow-hidden bg-ink pt-20 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_8%_24%,rgb(200_18_48/0.94)_0%,rgb(142_0_28/0.72)_30%,rgb(17_17_17/0)_68%)] sm:bg-[radial-gradient(ellipse_at_10%_26%,rgb(200_18_48/0.92)_0%,rgb(142_0_28/0.7)_32%,rgb(17_17_17/0)_72%)]"
      />
      <div className="container-x relative z-10">
        <div
          data-reveal-group
          className="grid items-start gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-10"
        >
          <div data-reveal-item className="flex flex-col items-start justify-start gap-5">
            <div className="footer-logo-frame">
              <Logo className="footer-logo-image" />
            </div>
            <p className="max-w-sm text-[0.95rem] leading-relaxed text-white/65">
              Creatif Business School helps learners build future-ready skills in marketing, design, technology and entrepreneurship through practical, expert-led courses.
            </p>
            <p className="text-sm text-white/50">
              Powered by <span className="font-semibold text-white">Creatif Business School</span>
            </p>
          </div>

          <nav data-reveal-item aria-label="Get help">
            <FooterHeading>Get Help</FooterHeading>
            <ul className="space-y-3 text-[0.95rem]">
              {HELP_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav data-reveal-item aria-label="Programs">
            <FooterHeading>Programs</FooterHeading>
            <ul className="space-y-3 text-[0.95rem]">
              {COURSES.map((c) => (
                <li key={c.slug}>
                  <Link to={`/courses/${c.slug}`} className={linkClass}>
                    {c.title}
                  </Link>
                </li>
              ))}
              {UPCOMING.map((u) => (
                <li key={u.slug}>
                  <Link to="/courses#upcoming" className={`${linkClass} inline-flex flex-wrap items-center gap-x-2 gap-y-1`}>
                    <span className="whitespace-nowrap">{u.title}</span>
                    <span className="rounded-full bg-brand/20 px-2 py-0.5 text-[0.6rem] font-semibold tracking-wider text-brand uppercase">
                      Upcoming
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div data-reveal-item>
            <FooterHeading>Contact</FooterHeading>
            <address className="space-y-4 text-[0.95rem] not-italic">
              <a href={SITE.phoneHref} className={`${linkClass} flex items-start gap-3`}>
                <Phone className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                {SITE.phoneDisplay}
              </a>
              <a href={`mailto:${SITE.email}`} className={`${linkClass} flex items-start gap-3 break-all`}>
                <Mail className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                {SITE.email}
              </a>
              <p className="flex items-start gap-3 text-white/65">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  {SITE.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </p>
            </address>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 py-7 text-sm text-white/50 sm:flex-row sm:items-center">
          <p>
            © {SITE.copyrightYear} {SITE.name}. Powered by Creatif Business School.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            Back to top <ArrowUp className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
