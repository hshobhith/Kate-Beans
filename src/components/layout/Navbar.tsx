'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Instagram, Mail, Menu, X, ChevronDown } from 'lucide-react'
import Logo from '@/public/assets/images/logo.jpg'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [dropdown, setDropdown] = useState<string | null>(null)

  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={Logo}
            alt="Kate Beans"
            width={42}
            height={42}
            className="rounded-full object-cover"
          />
          <span className="text-xl font-semibold tracking-wide text-teal-700 leading-tight">
            Kate<br />Beans
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-[15px] font-medium text-teal-700">

          {/* Courses */}
          <div className="relative group">
            <Link href="/courses" className="flex items-center gap-1 hover:opacity-70">
              Courses
            </Link>

            <div className="invisible absolute left-0 top-full z-50 mt-3 w-56 rounded-xl
              border border-gray-200 bg-white opacity-0 shadow-lg transition-all
              group-hover:visible group-hover:opacity-100">
              
              <Link href="/courses/video" className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50">
                Video Courses
              </Link>
              <Link href="/courses/sca" className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50">
                SCA Courses
              </Link>
              <Link href="/courses/workshops" className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50">
                Workshops & Events
              </Link>
              <Link href="/calendar" className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50">
                Calendar
              </Link>
            </div>
          </div>

          {/* Membership */}
          <div className="relative group">
            <Link href="/membership" className="flex items-center gap-1 hover:opacity-70">
              Membership
            </Link>

            <div className="invisible absolute left-1/2 top-full z-50 mt-3 w-52
              -translate-x-1/2 rounded-xl border border-gray-200 bg-white opacity-0
              shadow-lg transition-all group-hover:visible group-hover:opacity-100">
              
              <Link href="/membership/become-member" className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50">
                Become Member
              </Link>
              <Link href="/membership/become-lounge" className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50">
                Become Lounge
              </Link>
            </div>
          </div>

          {/* Store */}
          <div className="relative group">
            <Link href="/store" className="flex items-center gap-1 hover:opacity-70">
              Store
            </Link>

            <div className="invisible absolute left-1/2 top-full z-50 mt-3 w-48
              -translate-x-1/2 rounded-xl border border-gray-200 bg-white opacity-0
              shadow-lg transition-all group-hover:visible group-hover:opacity-100">
              
              <Link href="/store/digital-products" className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-50">
                Digital Products
              </Link>
            </div>
          </div>

        </nav>


        {/* Right Icons */}
        <div className="flex items-center gap-5 text-teal-700">
          <Link href="https://www.instagram.com/kate.beans/?igsh=MWNnb29rMmJoajdn#">
            <Instagram className="h-5 w-5 hover:opacity-70" />
          </Link>

          <Link href="#">
            <Mail className="h-5 w-5 hover:opacity-70" />
          </Link>

          {/* <Link href="/cart" className="relative">
            <ShoppingCart className="h-5 w-5 hover:opacity-70" />
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-teal-700 text-[10px] text-white">
              0
            </span>
          </Link> */}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-gray-200 bg-white px-6 py-4 space-y-4 text-teal-700">

          {/* Courses */}
          <button
            onClick={() => setDropdown(dropdown === 'courses' ? null : 'courses')}
            className="flex w-full items-center justify-between font-medium"
          >
            Courses <ChevronDown className="h-4 w-4" />
          </button>
          {dropdown === 'courses' && (
            <div className="pl-4 space-y-2 text-sm text-gray-700">
              <Link href="/courses/video">Video Courses</Link>
              <br />
              <Link href="/courses/sca">SCA Courses</Link>
              <br />
              <Link href="/courses/workshops">Workshops & Events</Link>
              <br />
              <Link href="/calendar">Calendar</Link>
            </div>
          )}

          {/* Membership */}
          <button
            onClick={() => setDropdown(dropdown === 'membership' ? null : 'membership')}
            className="flex w-full items-center justify-between font-medium"
          >
            Membership <ChevronDown className="h-4 w-4" />
          </button>
          {dropdown === 'membership' && (
            <div className="pl-4 space-y-2 text-sm text-gray-700">
              <Link href="/membership/become-member">Become Member</Link>
              <br />
              <Link href="/membership/become-lounge">Become Lounge</Link>
            </div>
          )}

          {/* Store */}
          <button
            onClick={() => setDropdown(dropdown === 'store' ? null : 'store')}
            className="flex w-full items-center justify-between font-medium"
          >
            Store <ChevronDown className="h-4 w-4" />
          </button>
          {dropdown === 'store' && (
            <div className="pl-4 space-y-2 text-sm text-gray-700">
              <Link href="/store/digital-products">Digital Products</Link>
            </div>
          )}
        </div>
      )}
    </header>
  )
}
