'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const items = [
  {
    title: 'Compassionate',
    content:
      'We lead with empathy, understanding the unique challenges faced by coffee business owners. Our approach is grounded in support, care, and genuine partnership.',
  },
  {
    title: 'Process-oriented',
    content:
      'Clear systems and repeatable processes are at the heart of sustainable growth. We help you simplify operations so your business runs with confidence and clarity.',
  },
  {
    title: 'Sustainability-focused',
    content:
      'Developing loyal customers, retaining employees, and practicing self care are the keys to building a sustainable business. We do this while focusing on caring for our community and the world that we live in.',
  },
]

export default function DistinctivesSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(2)

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className=" py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 md:grid-cols-2">

        {/* Left title */}
        <div>
          <h2 className="font-playfair text-4xl font-semibold text-teal-700 sm:text-5xl">
            Distinctives
          </h2>
        </div>

        {/* Right accordion */}
        <div className="divide-y divide-teal-200">
          {items.map((item, index) => (
            <div key={index} className="py-6">
              <button
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between text-left"
              >
                <span className="text-lg font-medium text-teal-700">
                  {item.title}
                </span>
                <ChevronDown
                  className={`h-5 w-5 text-teal-700 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <p className="mt-4 max-w-xl text-base leading-relaxed text-teal-700/90">
                  {item.content}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
