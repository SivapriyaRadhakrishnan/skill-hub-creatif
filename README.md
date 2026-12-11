# Creatif Business School

Multi-page learning platform website for Creatif Business School, powered by Creatif Digital Solutions.

React + Vite, React Router, Tailwind CSS v4, Framer Motion, GSAP ScrollTrigger, Lucide icons.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
npm run lint
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/courses` | Course listing with search + category filters |
| `/courses/:slug` | Course details (`young-ceo`, `web-development`, `modern-marketing`) |
| `/about` | About Us |
| `/contact` | Contact Us (accepts `?subject=` to prefill the form) |
| `*` | 404 |

Deep links need an SPA fallback on the host: `vercel.json` (Vercel) and `public/_redirects` (Netlify) are included.

## Editing content

All copy lives in `src/data/`, separate from the UI:

| File | Contents |
| --- | --- |
| `site.js` | Brand, contact details, nav + footer links, hero copy, final CTA, intro video URL |
| `courses.js` | Courses, upcoming AI courses, categories, AI Skill Bundle |
| `about.js` | About page sections, "Why Creatif Business School?" items |
| `testimonials.js` | Student testimonials (currently placeholders) |

Course fields left empty (`level`, `students`, `outcomes`, `curriculum`, `instructors`) show a
"to be announced" state on the course page — fill them in and the full sections appear automatically.
Icons referenced by name must be registered in `src/lib/icons.js`.

## Structure

```
src/
  components/   Navbar, Footer, CourseCard, CategoryCard, TestimonialCard, PageTransition
    home/       Hero and homepage sections
    ui/         Logo, Button, PageHeader, SectionHeading, CourseThumbnail, PendingBlock, StatusBadge, IntroModal
  pages/        Home, Courses, CourseDetails, About, Contact, NotFound
  data/         all editable content
  lib/          motion.js (GSAP scroll reveals/parallax), icons.js, useScrolled.js
  assets/       images
```

The contact form has no backend: on submit it opens the visitor's email app with the message
addressed to the school contact email. Connect a form service later if direct submission is needed.

Animations respect `prefers-reduced-motion`.
