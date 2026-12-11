import { useEffect, useRef } from 'react'
import { GOOGLE_REVIEWS_WIDGET_ID } from '../../data/testimonials'
import { useScrollReveal } from '../../lib/motion'
import SectionHeading from '../ui/SectionHeading'

export default function Testimonials() {
  const ref = useRef(null)
  const widgetRef = useRef(null)

  useScrollReveal(ref)

  useEffect(() => {
    const widget = widgetRef.current
    if (!widget) return undefined

    const script = document.createElement('script')
    script.src = 'https://app.wewidget.app/widget.js'
    script.async = true
    script.dataset.widgetId = GOOGLE_REVIEWS_WIDGET_ID
    script.dataset.wewidgetScript = 'true'
    document.body.appendChild(script)

    return () => {
      script.remove()
      widget.replaceChildren()
    }
  }, [])

  return (
    <section
      ref={ref}
      aria-labelledby="google-reviews-title"
      className="relative isolate overflow-hidden bg-white py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_100%_45%,rgb(255_239_243/0.66),transparent_28%),radial-gradient(ellipse_at_0%_80%,rgb(255_242_245/0.48),transparent_26%)]"
      />

      <div className="container-x relative z-10">
        <SectionHeading
          align="center"
          eyebrow="Google Reviews"
          title={<span id="google-reviews-title">What our customers say.</span>}
        />
        <div
          ref={widgetRef}
          data-review-widget={GOOGLE_REVIEWS_WIDGET_ID}
          className="mt-14 w-full"
          role="region"
          aria-label="Google Reviews"
        />
      </div>
    </section>
  )
}
