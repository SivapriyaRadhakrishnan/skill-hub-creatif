// Central brand + contact details. Update here and every page picks it up.

export const SITE = {
  name: 'Creatif Business School',
  parentCompany: 'Creatif Digital Solutions',
  tagline: 'Learn • Create • Grow',
  description:
    'Creatif Business School helps learners build future-ready skills in marketing, design, technology and entrepreneurship through practical, expert-led courses.',
  email: 'creatifbusinessschool@gmail.com',
  phoneDisplay: '+91 90722 72293',
  phoneHref: 'tel:+919072272293',
  address: ['First Floor, CIASL Business Centre', 'CIAL Aero Park'],
  mapQuery: 'CIASL Business Centre, CIAL Aero Park',
  copyrightYear: 2026,
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Courses', to: '/courses' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
]

// Footer "Get Help" column.
export const HELP_LINKS = [
  { label: 'Contact Us', to: '/contact' },
  { label: 'Course Enquiries', to: '/contact?subject=Course%20enquiry' },
  { label: 'About Us', to: '/about' },
  { label: 'All Courses', to: '/courses' },
]

export const HERO = {
  eyebrow: ['Learn', 'Upskill', 'Succeed'],
  // Line 1 renders white, line 2 renders in brand red.
  headline: ['Build Real Business Skills &', 'Grow Your Career'],
  description:
    'Industry-focused courses for Sales, Commerce, Management and MBA students to gain practical skills, build professional connections and create better opportunities.',
  cta: { label: 'Explore Courses', to: '/courses' },
  // Background photo. Replace these files (keep the names) to change the image.
  //   src/assets/images/hero-students.webp         wide 16:9, ~2400px (landscape screens)
  //   src/assets/images/hero-students-mobile.webp  portrait 3:4, ~1080px (phones, portrait tablets)
  imageAlt: 'Students collaborating with laptops during a session in a modern conference room',
}

export const FINAL_CTA = {
  eyebrow: 'Your next skill starts here',
  title: 'Start Learning Your Skills Today.',
  description: 'Pick a programme, learn by doing, and build skills you can use from day one.',
  cta: { label: 'Explore Courses', to: '/courses' },
}
