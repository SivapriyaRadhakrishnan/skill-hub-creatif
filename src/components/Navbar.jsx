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
  const isHome = pathname === '/'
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
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE }}
      className={isHome
        ? 'fixed inset-x-0 top-0 z-50 border-b border-[#EAEAEA] bg-white/90 shadow-[0_4px_18px_rgb(23_23_23/0.045)] backdrop-blur-xl transition-[background-color,box-shadow,backdrop-filter] duration-500'
        : 'fixed top-5 left-1/2 z-50 w-[90%] max-w-[1500px] -translate-x-1/2 rounded-[24px] border border-white/20 bg-[linear-gradient(105deg,rgb(215_220_226/0.25)_0%,rgb(35_37_42/0.66)_52%,rgb(242_24_50/0.2)_100%)] shadow-[0_12px_36px_rgb(0_0_0/0.22),inset_0_1px_0_rgb(255_255_255/0.22)] backdrop-blur-[24px] backdrop-saturate-[160%] transition-[background-color,box-shadow,backdrop-filter] duration-500'}
    >
      <nav
        aria-label="Main"
        className={isHome
          ? 'mx-auto grid h-[78px] w-[90%] max-w-[1500px] grid-cols-[1fr_auto] items-center px-0 sm:grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr]'
          : 'grid h-[76px] w-full grid-cols-[1fr_auto] items-center px-3 transition-[height] duration-500 sm:px-5 lg:grid-cols-[1fr_auto_1fr] lg:px-8'}
      >
        <Logo onClick={close} />

        <ul className="hidden items-center gap-10 lg:col-start-2 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.to, pathname)
            return (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 text-[0.95rem] font-medium transition-colors duration-300 ${
                    isHome
                      ? active ? 'text-brand' : 'text-[#222222] hover:text-brand'
                      : active ? 'text-white' : 'text-white/85 hover:text-white'
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className={`absolute inset-x-0 ${isHome ? '-bottom-[1.25rem]' : '-bottom-[1.15rem]'} h-0.5 rounded-full bg-brand`}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </NavLink>
              </li>
            )
          })}
        </ul>

        <div className="col-start-2 flex items-center justify-self-end gap-3 lg:col-start-3">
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
    </motion.header>
  )
}
