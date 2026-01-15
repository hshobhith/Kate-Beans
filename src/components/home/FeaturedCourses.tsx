import Link from 'next/link'

export default function FeaturedCourses() {
  const courses = [
    { id: 'barista', title: 'Barista Essentials' },
    { id: 'latte-art', title: 'Latte Art Mastery' },
    { id: 'roasting', title: 'Coffee Roasting Deep Dive' },
  ]

  return (
    <section className="py-16 px-8 text-center">
      <h2 className="text-3xl font-serif mb-8">Featured Courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {courses.map(course => (
          <Link
            key={course.id}
            href={`/courses/${course.id}`}
            className="border px-6 py-8 rounded-lg hover:shadow-lg transition"
          >
            {course.title}
          </Link>
        ))}
      </div>
    </section>
  )
}
