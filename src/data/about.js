// About page + "Why Creatif Business School?" content.
// Mission / vision / approach copy is draft wording for review.
import classroom from '../assets/images/about-classroom.webp'
import mentoring from '../assets/images/about-mentoring.webp'
import handsOn from '../assets/images/about-handson.webp'
import learners from '../assets/images/about-learners.webp'

export const WHY = {
  eyebrow: 'Why Creatif Business School?',
  title: 'Learning designed for real-world results.',
  description:
    'Creatif Business School is the learning platform of Creatif Digital Solutions — built around the skills our own teams use every day.',
  items: [
    {
      title: 'Practical Learning',
      text: 'Learn by doing. Every course is built around hands-on projects and real-world tasks.',
      icon: 'Hammer',
    },
    {
      title: 'Certifications',
      text: 'Earn a certificate on completion to showcase your new skills.',
      icon: 'Award',
    },
    {
      title: 'Premium Classes',
      text: 'Expert-led sessions with structured, carefully designed course material.',
      icon: 'Gem',
    },
    {
      title: 'Internship Opportunities',
      text: 'Put your skills to work with internship opportunities for eligible learners.',
      icon: 'Briefcase',
    },
  ],
}

export const ABOUT = {
  header: {
    eyebrow: 'About Us',
    title: 'About Creatif Business School',
    intro:
      'Creatif Business School is the learning platform powered by Creatif Business School — created to help learners build practical, future-ready skills in marketing, design, technology and entrepreneurship.',
    image: classroom,
    imageAlt: 'A Creatif Business School session in progress with learners gathered around a conference table',
  },
  whoWeAre: {
    eyebrow: 'Who We Are',
    title: 'Built by a team that works in the industry.',
    paragraphs: [
      'Creatif Business School is part of Creatif Digital Solutions. Our courses draw on the same marketing, design and development work our teams deliver every day.',
      'We bring that experience into the classroom so learners understand not just the tools, but how real work gets done.',
    ],
    image: mentoring,
    imageAlt: 'A mentor guiding a learner at a workstation',
  },
  mission: {
    title: 'Our Mission',
    text: 'To make practical, career-focused skills accessible to every learner through hands-on, expert-led education.',
    icon: 'Target',
  },
  vision: {
    title: 'Our Vision',
    text: 'A generation of confident creators, builders and entrepreneurs ready for the future of work.',
    icon: 'Eye',
  },
  approach: {
    eyebrow: 'Our Learning Approach',
    title: 'Learn. Create. Grow.',
    description: 'Every programme follows the same simple idea: understand it, use it, and grow with it.',
    steps: [
      {
        title: 'Learn',
        text: 'Structured, expert-led sessions that build a strong foundation.',
        icon: 'BookOpen',
      },
      {
        title: 'Create',
        text: 'Apply each concept through hands-on projects and practical tasks.',
        icon: 'PenTool',
      },
      {
        title: 'Grow',
        text: 'Build confidence, earn certification and take the next step in your career.',
        icon: 'TrendingUp',
      },
    ],
  },
  career: {
    eyebrow: 'Practical & Career-Focused',
    title: 'Education that prepares you for real work.',
    paragraphs: [
      'Our courses are designed around the skills employers and clients actually look for. Learners work on practical tasks from the start, in a professional workspace.',
    ],
    images: [
      { src: handsOn, alt: 'A learner working on a design project on a laptop' },
      { src: learners, alt: 'Learners working at their desks in the Creatif workspace' },
    ],
  },
}
