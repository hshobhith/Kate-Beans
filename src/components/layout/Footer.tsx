import { Instagram, Mail } from "lucide-react";
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#f6f5f2] border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10 text-sm text-gray-700">
        
        {/* Left: Subscribe */}
        <div>
          <p className="text-teal-700 mb-2">Stay in touch.</p>
          <h3 className="text-2xl font-semibold text-teal-800 mb-4">
            Subscribe
          </h3>
          <p className="mb-6 max-w-sm">
            Get updates about courses, exclusive discounts, and valuable coffee
            content directly in your inbox.
          </p>

          <div className="flex items-center gap-3">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
            <button className="bg-black text-white px-5 py-2 rounded-md hover:bg-black/90 transition">
              Sign Up
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-3">
            Your information is never shared with others.
          </p>
        </div>

        {/* Middle: Links */}
        <div>
          <h4 className="text-teal-800 font-medium mb-4">Questions?</h4>
          <ul className="space-y-3">
            <li>
              <a href="/contact" className="hover:text-teal-700 underline-offset-4 hover:underline">
                Contact us
              </a>
            </li>
            <li className="flex gap-4">
              <Link href="https://www.instagram.com/kate.beans/?igsh=MWNnb29rMmJoajdn#" aria-label="Instagram">
                <Instagram className="h-5 w-5 hover:opacity-70" />
              </Link>
              <Link href="#" aria-label="Email">
                <Mail className="h-5 w-5 hover:opacity-70" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Right: Legal */}
        <div>
          <ul className="space-y-3">
            <li>
              <a href="/about" className="hover:text-teal-700 underline-offset-4 hover:underline">
                About
              </a>
            </li>
            <li>
              <a href="/privacy" className="hover:text-teal-700 underline-offset-4 hover:underline">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/terms" className="hover:text-teal-700 underline-offset-4 hover:underline">
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href="/news" className="hover:text-teal-700 underline-offset-4 hover:underline">
                News & Updates
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="text-center text-xs text-gray-500 pb-6">
        © {new Date().getFullYear()} Kate Beans Courses. All rights reserved.
      </div>
    </footer>
  )
}
