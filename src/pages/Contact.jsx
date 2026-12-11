import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react'
import { SITE } from '../data/site'
import { EASE, useScrollReveal } from '../lib/motion'
import PageTransition from '../components/PageTransition'
import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ui/Button'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (!v.subject.trim()) e.subject = 'Please add a subject.'
  if (v.message.trim().length < 10) e.message = 'Please write a message (at least 10 characters).'
  return e
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-brand">
          {error}
        </p>
      )}
    </div>
  )
}

const inputClass = (err) =>
  `w-full rounded-2xl border bg-white px-5 text-[0.95rem] transition-[border-color,box-shadow] outline-none placeholder:text-neutral-400 focus:border-brand focus:shadow-[0_0_0_4px_rgb(242_24_50/0.1)] ${
    err ? 'border-brand' : 'border-line'
  }`

export default function Contact() {
  const ref = useRef(null)
  useScrollReveal(ref)
  const [params] = useSearchParams()
  const [values, setValues] = useState({
    name: '',
    email: '',
    subject: params.get('subject') ?? '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  // No backend is configured: the form composes an email in the visitor's mail app.
  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus()
      return
    }
    const body = `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      values.subject.trim(),
    )}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const details = [
    { icon: Phone, label: 'Call us', value: SITE.phoneDisplay, href: SITE.phoneHref },
    { icon: Mail, label: 'Email us', value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: MapPin, label: 'Visit us', value: SITE.address.join(', ') },
  ]
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&z=16&output=embed`
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`

  return (
    <PageTransition title="Contact Us">
      <PageHeader
        eyebrow="Contact Us"
        title={
          <>
            Let’s talk about your <span className="text-brand">learning goals.</span>
          </>
        }
        intro="Have a question about a course, enrolment or the AI Skill Bundle? Reach out and our team will get back to you."
      />

      <div ref={ref}>
        <section className="py-16 sm:py-24">
          <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            {/* Details */}
            <div className="min-w-0">
              <h2 data-reveal className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Get in touch
              </h2>
              <p data-reveal className="mt-3 text-muted">
                Creatif Business School is powered by {SITE.parentCompany}.
              </p>
              <ul data-reveal-group className="mt-10 space-y-4">
                {details.map(({ icon: IconCmp, label, value, href }) => {
                  const inner = (
                    <>
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blush text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                        <IconCmp className="size-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold tracking-[0.18em] text-muted uppercase">
                          {label}
                        </span>
                        <span className="mt-1 block font-bold [overflow-wrap:anywhere] text-ink">{value}</span>
                      </span>
                    </>
                  )
                  const cls =
                    'group flex items-center gap-5 rounded-3xl border border-line bg-white p-5 transition-[border-color,box-shadow] duration-300'
                  return (
                    <li key={label} data-reveal-item>
                      {href ? (
                        <a href={href} className={`${cls} hover:border-brand/30 hover:shadow-soft`}>
                          {inner}
                        </a>
                      ) : (
                        <div className={cls}>{inner}</div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Form */}
            <div data-reveal className="min-w-0 rounded-[2rem] border border-line bg-white p-6 shadow-soft sm:p-10">
              <AnimatePresence mode="wait" initial={false}>
                {sent ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="flex flex-col items-center py-10 text-center"
                    role="status"
                  >
                    <span className="grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                      <CheckCircle2 className="size-8" aria-hidden="true" />
                    </span>
                    <h2 className="mt-6 text-2xl font-extrabold tracking-tight">Your email is ready to send</h2>
                    <p className="mt-3 max-w-sm text-muted">
                      We’ve opened your email app with your message. If nothing opened, email us directly at{' '}
                      <a href={`mailto:${SITE.email}`} className="font-semibold break-all text-brand">
                        {SITE.email}
                      </a>
                      .
                    </p>
                    <Button variant="outline" className="mt-8" onClick={() => setSent(false)}>
                      Back to form
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    noValidate
                    onSubmit={onSubmit}
                    className="grid gap-5 sm:grid-cols-2"
                    aria-label="Contact form"
                  >
                    <h2 className="text-2xl font-extrabold tracking-tight sm:col-span-2">Send us a message</h2>
                    <Field id="name" label="Name" error={errors.name}>
                      <input
                        id="name"
                        name="name"
                        autoComplete="name"
                        value={values.name}
                        onChange={onChange}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        placeholder="Your name"
                        className={`${inputClass(errors.name)} h-13`}
                      />
                    </Field>
                    <Field id="email" label="Email" error={errors.email}>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={onChange}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        placeholder="you@example.com"
                        className={`${inputClass(errors.email)} h-13`}
                      />
                    </Field>
                    <div className="sm:col-span-2">
                      <Field id="subject" label="Subject" error={errors.subject}>
                        <input
                          id="subject"
                          name="subject"
                          value={values.subject}
                          onChange={onChange}
                          aria-invalid={!!errors.subject}
                          aria-describedby={errors.subject ? 'subject-error' : undefined}
                          placeholder="What is this about?"
                          className={`${inputClass(errors.subject)} h-13`}
                        />
                      </Field>
                    </div>
                    <div className="sm:col-span-2">
                      <Field id="message" label="Message" error={errors.message}>
                        <textarea
                          id="message"
                          name="message"
                          rows={6}
                          value={values.message}
                          onChange={onChange}
                          aria-invalid={!!errors.message}
                          aria-describedby={errors.message ? 'message-error' : undefined}
                          placeholder="Tell us how we can help…"
                          className={`${inputClass(errors.message)} resize-y py-4`}
                        />
                      </Field>
                    </div>
                    <div className="flex flex-col items-start gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-muted">Sending opens your email app with this message.</p>
                      <Button
                        type="submit"
                        size="lg"
                        icon={<Send className="size-4" aria-hidden="true" />}
                        className="w-full sm:w-auto"
                      >
                        Send Message
                      </Button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Map */}
        <section aria-labelledby="map-title" className="pb-24 sm:pb-32">
          <div className="container-x">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p data-reveal className="eyebrow mb-4">
                  Our Location
                </p>
                <h2 id="map-title" data-reveal className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {SITE.address.join(', ')}
                </h2>
              </div>
              <div data-reveal>
                <Button href={mapLink} target="_blank" rel="noreferrer" variant="outline" icon={<ExternalLink className="size-4" aria-hidden="true" />}>
                  Open in Google Maps
                </Button>
              </div>
            </div>
            <div data-reveal className="overflow-hidden rounded-[2rem] border border-line bg-blush shadow-soft">
              <iframe
                title={`Map showing ${SITE.mapQuery}`}
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[22rem] w-full sm:h-[28rem]"
              />
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
