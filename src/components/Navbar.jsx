import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../data/site'
import { EASE } from '../lib/motion'
import Logo from './ui/Logo'
import Button from './ui/Button'

/** Home matches "/" exactly; other links also match their nested routes (e.g. /courses/young-ceo). */
function isLinkActive(to, pathname) {
  return to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`)
}

export default function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#EAEAEA] bg-white shadow-[0_4px_18px_rgb(23_23_23/0.045)]">
      <nav
        aria-label="Main"
        className="relative mx-auto flex h-[82px] w-full max-w-[1500px] items-center justify-between px-[5.5%] lg:h-[104px]"
      >
        <Logo contained enlarged onClick={close} className="max-w-[calc(100vw-6rem)]" />

        <ul className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-5 lg:flex xl:gap-10">
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.to, pathname)
            return (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 text-[0.95rem] font-medium transition-colors duration-300 ${
                    active ? 'text-brand' : 'text-[#222222] hover:text-brand'
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 -bottom-[1.25rem] h-0.5 rounded-full bg-brand"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </NavLink>
              </li>
            )
          })}
        </ul>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden sm:block">
            <Button to="/courses" arrow>
              Explore Courses
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-brand hover:text-brand lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden border-t border-line lg:hidden"
          >
            <ul className="container-x flex flex-col py-4">
              {NAV_LINKS.map((link, i) => {
                const active = isLinkActive(link.to, pathname)
                return (
                  <motion.li
                    key={link.to}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.1, duration: 0.4, ease: EASE }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={close}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center justify-between py-3 text-lg font-semibold ${
                        active ? 'text-brand' : 'text-ink'
                      }`}
                    >
                      {link.label}
                      {active && <span className="size-2 rounded-full bg-brand" aria-hidden="true" />}
                    </NavLink>
                  </motion.li>
                )
              })}
              <li className="pt-3 sm:hidden">
                <Button to="/courses" arrow className="w-full" onClick={close}>
                  Explore Courses
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
