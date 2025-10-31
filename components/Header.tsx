"use client"

import Link from "next/link"
import { useState } from "react"
import Logosvg from "./assets/icons/logosvg"
import TwitterIcon from "./assets/icons/TwitterIcon"
import TikTokIcon from "./assets/icons/TikTokIcon"
import YouTubeIcon from "./assets/icons/YouTubeIcon"
import InstagramIcon from "./assets/icons/InstagramIcon"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#1a1f2e]/95 backdrop-blur-sm border-b border-gray-800">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="#"
              className="text-white hover:text-[#c4ff3e] transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              href="#"
              className="text-white hover:text-[#c4ff3e] transition-colors font-medium"
            >
              Partners
            </Link>
            <Link
              href="#"
              className="text-white hover:text-[#c4ff3e] transition-colors font-medium"
            >
              How to play
            </Link>
            <Link
              href="#"
              className="text-white hover:text-[#c4ff3e] transition-colors font-medium"
            >
              FAQs
            </Link>
          </div>
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Logosvg />
          </Link>

          {/* Desktop Social Icons */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
              aria-label="Twitter"
            >
              <TwitterIcon className="w-5 h-5" />
            </Link>
            <Link
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
              aria-label="TikTok"
            >
              <TikTokIcon className="w-5 h-5" />
            </Link>
            <Link
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
              aria-label="YouTube"
            >
              <YouTubeIcon className="w-5 h-5" />
            </Link>
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-5 h-5" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col gap-4">
              <Link
                href="#"
                className="text-white hover:text-[#c4ff3e] transition-colors font-medium"
              >
                Home
              </Link>
              <Link
                href="#"
                className="text-white hover:text-[#c4ff3e] transition-colors font-medium"
              >
                Partners
              </Link>
              <Link
                href="#"
                className="text-white hover:text-[#c4ff3e] transition-colors font-medium"
              >
                How to play
              </Link>
              <Link
                href="#"
                className="text-white hover:text-[#c4ff3e] transition-colors font-medium"
              >
                FAQs
              </Link>
              <Link
                href="#"
                className="bg-[#c4ff3e] text-[#1a1f2e] px-6 py-2.5 rounded-full font-bold hover:bg-[#b3ee2d] transition-colors text-center"
              >
                Wanna play? Tap in →
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
