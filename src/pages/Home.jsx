import PageTransition from '../components/PageTransition'
import Hero from '../components/home/Hero'
import TopCategories from '../components/home/TopCategories'
import FeaturedCourses from '../components/home/FeaturedCourses'
import AiBundle from '../components/home/AiBundle'
import WhyUs from '../components/home/WhyUs'
import Testimonials from '../components/home/Testimonials'
import FinalCta from '../components/home/FinalCta'

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <TopCategories />
      <FeaturedCourses />
      <AiBundle />
      <WhyUs />
      <Testimonials />
      <FinalCta />
    </PageTransition>
  )
}
