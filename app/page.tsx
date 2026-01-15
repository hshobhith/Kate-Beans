import Hero from '@/src/components/home/Hero'
import FeaturedCourses from '@/src/components/home/FeaturedCourses'
import StorySection from '@/src/components/home/Story'
// import AboutSection from '@/components/home/AboutSection'
// import CTA from '@/src/components/home/CTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <StorySection
        title="What are your coffee aspirations?"
        description={[
          "Hey there! I’m Kate, and if you’re here, it’s probably because coffee means more to you than just a daily habit.",
          "At Kate Beans Coffee Academy, my mission is simple: to make high-quality coffee education accessible and practical.",
          "Let’s make your coffee experience even better, together!",
        ]}
        name="Kate"
        role="Founder & Educator"
        image="/assets/images/founder.jpeg"
      />
      {/* <FeaturedCourses /> */}
      {/* <AboutSection />
      <CTA /> */}
    </>
  )
}
