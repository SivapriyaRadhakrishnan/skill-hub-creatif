import { useEffect, useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EASE } from '../lib/motion'

/**
 * Wraps each page: fades/slides it in and out, resets scroll (or jumps to the
 * URL #hash), sets the document title and refreshes GSAP ScrollTriggers.
 */
export default function PageTransition({ title, children }) {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  useEffect(() => {
    document.title = title ? `${title} | Creatif Business School` : 'Creatif Business School | Learn • Create • Grow'
  }, [title])

  // Re-measure trigger positions once the page and its images have settled.
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 600)
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => {
      clearTimeout(t)
      window.removeEventListener('load', onLoad)
    }
  }, [pathname])

  return (
    <motion.main
      id="main"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      {children}
    </motion.main>
  )
}
