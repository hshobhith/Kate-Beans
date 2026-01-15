import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Navbar from '@/src/components/layout/Navbar'
import Footer from '@/src/components/layout/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'Kate Beans',
  description: 'Premium coffee education & courses.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        className={`
          ${inter.variable}
          ${playfair.variable}
          bg-[#f5f1ec]
          text-[#2b1e16]
          font-inter
        `}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
