import Image from 'next/image'

type StorySectionProps = {
  title: string
  description: string[]
  name: string
  role: string
  image: string
}

export default function StorySection({
  title,
  description,
  name,
  role,
  image,
}: StorySectionProps) {
  return (
    <section className="bg-teal-800 px-6 py-20 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 md:grid-cols-2">

        {/* Left Content */}
        <div>
          <h2 className="mb-8 text-4xl md:text-5xl font-serif">
            {title}
          </h2>

          <div className="space-y-6 text-sm leading-relaxed opacity-95">
            {description.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center md:justify-end">
          <div className="story-float relative text-center">
            <div className="h-64 w-64 overflow-hidden rounded-full border-4 border-white/30 md:h-72 md:w-72">
              <Image
                src={image}
                alt={name}
                width={320}
                height={320}
                className="h-full w-full object-cover"
              />
            </div>

            <h3 className="mt-6 text-2xl font-semibold">
              {name}
            </h3>
            <p className="text-sm opacity-90">
              {role}
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
