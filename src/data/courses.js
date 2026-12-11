// Course catalogue. Pages and components read from here — edit content in this file only.
//
// Fields marked "not yet supplied" are intentionally empty. The UI shows a
// tasteful "to be announced" state for them instead of invented details.
//   level        string | null
//   students     number | null   (verified figure only)
//   outcomes     string[]        "What You'll Learn"
//   curriculum   { title, topics?: string[] }[]
//   instructors  { name, role, bio?, photo? }[]
// icon: a lucide-react icon name registered in src/lib/icons.js

export const COURSES = [
  {
    slug: 'young-ceo',
    title: 'Young CEO',
    category: 'Entrepreneurship',
    duration: '26 Weeks',
    status: 'available',
    icon: 'Rocket',
    summary:
      'An entrepreneurship programme that takes you from idea to venture — business thinking, leadership and practical skills to start and run your own business.',
    intro: 'Entrepreneurship and leadership for young founders.',
    description: [
      'Young CEO is a 26-week entrepreneurship programme from Creatif Business School for learners who want to turn ideas into ventures.',
      'The programme focuses on practical, real-world learning — building the business thinking and leadership skills needed to start and run a business.',
    ],
    level: null,
    students: null,
    outcomes: [], // not yet supplied
    curriculum: [], // not yet supplied
    instructors: [], // not yet supplied
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    category: 'Technology',
    duration: '26 Weeks',
    status: 'available',
    icon: 'Code2',
    summary:
      'Learn to design, build and launch modern, responsive websites through hands-on projects guided by working developers.',
    intro: 'Build and ship modern, responsive websites.',
    description: [
      'Web Development is a 26-week programme from Creatif Business School covering how modern websites are designed, built and launched.',
      'Learning is hands-on and project-based, so you build real work as you progress through the course.',
    ],
    level: null,
    students: null,
    outcomes: [],
    curriculum: [],
    instructors: [],
  },
  {
    slug: 'modern-marketing',
    title: 'Modern Marketing',
    category: 'Marketing',
    duration: '10 Weeks',
    status: 'available',
    icon: 'Megaphone',
    summary:
      'Master the essentials of digital marketing — strategy, social media, content and campaigns — with practical, real-world assignments.',
    intro: 'Digital strategy, social media and performance marketing.',
    description: [
      'Modern Marketing is a 10-week programme from Creatif Business School covering the essentials of digital marketing.',
      'The course is built around practical assignments so you can apply what you learn to real marketing work.',
    ],
    level: null,
    students: null,
    outcomes: [],
    curriculum: [],
    instructors: [],
  },
]

// Upcoming categories — never shown as available courses.
export const UPCOMING = [
  {
    slug: 'ai-video-editing',
    title: 'AI Video Editing',
    blurb: 'Edit faster and smarter with AI-powered video tools.',
    icon: 'Clapperboard',
    status: 'upcoming',
  },
  {
    slug: 'ai-graphic-designing',
    title: 'AI Graphic Designing',
    blurb: 'Create striking visuals with AI-assisted design.',
    icon: 'Palette',
    status: 'upcoming',
  },
  {
    slug: 'ai-content-creation',
    title: 'AI Content Creation',
    blurb: 'Plan, write and produce content with AI workflows.',
    icon: 'PenTool',
    status: 'upcoming',
  },
]

// Home "Top Categories": available courses link to their page, upcoming to the Courses page.
export const CATEGORIES = [
  ...COURSES.map((c) => ({
    id: c.slug,
    title: c.title,
    blurb: c.intro,
    icon: c.icon,
    status: 'available',
    to: `/courses/${c.slug}`,
  })),
  ...UPCOMING.map((u) => ({
    id: u.slug,
    title: u.title,
    blurb: u.blurb,
    icon: u.icon,
    status: 'upcoming',
    to: '/courses#upcoming',
  })),
]

export const COURSE_FILTERS = ['All', ...new Set(COURSES.map((c) => c.category))]

// NOTE: the brief describes a five-course bundle without listing the courses.
// This list is an assumption — confirm and edit as needed.
export const AI_BUNDLE = {
  eyebrow: 'AI Skill Bundle',
  title: 'Five AI-powered courses. One complete skill set.',
  description:
    'Get access to the full AI Skill Bundle and learn the creative and digital skills that work together in the real world.',
  courses: [
    { title: 'AI Video Editing', status: 'upcoming' },
    { title: 'AI Graphic Designing', status: 'upcoming' },
    { title: 'AI Content Creation', status: 'upcoming' },
    { title: 'Modern Marketing', status: 'available' },
    { title: 'Web Development', status: 'available' },
  ],
  cta: { label: 'Get Full Access', to: '/contact?subject=AI%20Skill%20Bundle' },
}

export function getCourse(slug) {
  return COURSES.find((c) => c.slug === slug)
}
