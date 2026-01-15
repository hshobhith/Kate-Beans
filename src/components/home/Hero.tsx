import Link from 'next/link'
import StorySection from './Story'

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      
      {/* Background Video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/assets/videos/video1.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6">
        <div className="max-w-5xl text-center text-white">

          <h1 className="mb-6 text-5xl md:text-6xl font-serif">
            Master Coffee Craft
          </h1>

          <p className="mb-10 text-lg opacity-90">
            Learn from experts — from bean to cup.
          </p>

          {/* Courses & Membership */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 mb-12">

          {/* COURSES */}
          <div className="rounded-2xl border border-white/20  p-6 backdrop-blur-md">
            <h3 className="mb-4 text-xl font-semibold uppercase tracking-wide">
              Courses
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Link href="/courses/video" className="hero-card">
                Video Courses
              </Link>

              <Link href="/courses/sca" className="hero-card">
                SCA Courses
              </Link>

              <Link href="/courses/workshops" className="hero-card">
                Workshops & Events
              </Link>

              <Link href="/calendar" className="hero-card">
                Calendar
              </Link>
            </div>
          </div>

          {/* MEMBERSHIP */}
          <div className="rounded-2xl border border-white/20 p-6 backdrop-blur-md">
            <h3 className="mb-4 text-xl font-semibold uppercase tracking-wide">
              Membership
            </h3>

            <div className="grid grid-cols-1 gap-3">
              <Link href="/membership/become-member" className="hero-card">
                Become Member
              </Link>

              <Link href="/membership/become-lounge" className="hero-card">
                Become Lounge
              </Link>
            </div>
          </div>

        </div>


        </div>
      </div>

    </section>
    
  )
}
