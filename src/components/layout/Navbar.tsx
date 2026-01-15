'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Instagram, Mail } from 'lucide-react'
import Logo from '@/public/assets/images/logo.jpg'

export default function Header() {
  return (
    <header className="w-full border-b border-gray-200">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={Logo}
            alt="kate Beans"
            width={42}
            height={42}
            className="rounded-full object-cover"
          />
          <span className="text-xl font-semibold tracking-wide text-teal-700">
            Kate<br />Beans
          </span>
        </Link>

        {/* Center: Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-[15px] font-medium text-teal-700">
          <div className="relative group">
            {/* Parent link */}
            <Link
              href="/courses"
              className="hover:opacity-70 flex items-center gap-1"
            >
              Courses
            </Link>

            {/* Dropdown */}
            <div className="invisible absolute left-0 top-full z-50 mt-3 w-56 rounded-xl border border-gray-200 bg-white opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <Link
                href="/courses/video"
                className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50"
              >
                Video Courses
              </Link>

              <Link
                href="/courses/sca"
                className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50"
              >
                SCA Courses
              </Link>

              <Link
                href="/courses/workshops"
                className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50"
              >
                Workshops & Events
              </Link>

              <Link
                href="/calendar"
                className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50"
              >
                Calendar
              </Link>
            </div>
          </div>

          <div className="relative group">
            {/* Parent */}
            <Link
              href="/membership"
              className="hover:opacity-70 flex items-center gap-1"
            >
              Membership
            </Link>

            {/* Dropdown */}
            <div className="invisible absolute left-1/2 top-full z-50 mt-3 w-52 -translate-x-1/2 rounded-xl border border-gray-200 bg-white opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
              
              <Link
                href="/membership/become-member"
                className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50"
              >
                Become Member
              </Link>

              <Link
                href="/membership/become-lounge"
                className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50"
              >
                Become Lounge
              </Link>
            </div>
          </div>
          <div className="relative group">
            {/* Parent */}
            <Link
              href="/store"
              className="hover:opacity-70 flex items-center gap-1"
            >
              Store
            </Link>

            {/* Dropdown */}
            <div className="invisible absolute left-1/2 top-full z-50 mt-3 w-48 -translate-x-1/2 rounded-xl border border-gray-200 bg-white opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
              
              <Link
                href="/store/digital-products"
                className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50"
              >
                Digital Products
              </Link>
            </div>
          </div>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-6 text-teal-700">
          {/* <Link href="/login" className="text-sm font-medium hover:opacity-70">
            Login
          </Link> */}

          <Link href="https://www.instagram.com/kate.beans/?igsh=MWNnb29rMmJoajdn#" aria-label="Instagram">
            <Instagram className="h-5 w-5 hover:opacity-70" />
          </Link>

          <Link href="#" aria-label="Email">
            <Mail className="h-5 w-5 hover:opacity-70" />
          </Link>

          <Link href="/cart" className="relative">
            <ShoppingCart className="h-5 w-5 hover:opacity-70" />
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-teal-700 text-[10px] text-white">
              0
            </span>
          </Link>
        </div>
      </div>
    </header>
  )
}
