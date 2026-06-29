import { useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'

const NAV_LINKS = ['Work', 'Studio', 'Process', 'Contact']

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black font-geist">

      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: '70% center' }}
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_204221_5339e40b-e73d-4ab0-9c65-79c18c66fd50.mp4"
          type="video/mp4"
        />
      </video>

      {/* Subtle dark vignette over video */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />

      {/* Navbar */}
      <nav className="relative z-30 flex items-center justify-between px-6 py-5 md:px-12 lg:px-16">
        {/* Left: logo + desktop links */}
        <div className="flex items-center gap-10">
          <span className="text-lg font-semibold tracking-tight text-white sm:text-xl">
            Veloris
          </span>
          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm text-white/80 transition-colors hover:text-white"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Right: CTA (desktop) + hamburger (mobile) */}
        <div className="flex items-center gap-4">
          <button className="hidden rounded-lg bg-white px-5 py-2 text-sm font-medium text-black transition-transform hover:scale-105 md:block">
            Start a Project
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="relative z-50 flex h-10 w-10 items-center justify-center md:hidden active:scale-90"
            aria-label="Toggle menu"
          >
            <span
              className={`absolute transition-all duration-300 ${
                mobileMenuOpen
                  ? 'rotate-0 scale-100 opacity-100'
                  : 'rotate-90 scale-75 opacity-0'
              }`}
            >
              <X size={22} color="white" />
            </span>
            <span
              className={`absolute transition-all duration-300 ${
                mobileMenuOpen
                  ? '-rotate-90 scale-75 opacity-0'
                  : 'rotate-0 scale-100 opacity-100'
              }`}
            >
              <Menu size={22} color="white" />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`absolute inset-x-0 top-0 z-20 overflow-hidden bg-black/98 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileMenuOpen
            ? 'h-screen opacity-100'
            : 'h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div
          className={`flex h-full flex-col justify-center px-8 transition-all delay-100 duration-500 ${
            mobileMenuOpen
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}
        >
          <div className="flex flex-col gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-medium text-white/90 transition-colors hover:text-white"
              >
                {link}
              </a>
            ))}
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="mt-8 rounded-full bg-white px-8 py-3.5 text-base font-medium text-black transition-transform hover:scale-105 self-start"
          >
            Start a Project
          </button>
        </div>
      </div>

      {/* Hero content */}
      <div
        className="relative z-10 flex h-[calc(100vh-80px)] flex-col justify-between
          px-6 pb-10 pt-12
          sm:pb-12 sm:pt-16
          md:px-12 md:pb-16 md:pt-20
          lg:px-16"
      >
        {/* Top */}
        <div className="max-w-3xl">
          <p
            className="mb-4 text-xs text-white/90 sm:mb-6 sm:text-sm"
            style={{ animation: 'fadeSlideUp 0.8s ease 0.2s both' }}
          >
            Creative Direction & Digital Craft
          </p>
          <h1
            className="text-3xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ animation: 'fadeSlideUp 0.8s ease 0.4s both' }}
          >
            We build brands<br />
            that people<br />
            remember.
          </h1>
        </div>

        {/* Bottom */}
        <div>
          <p
            className="mb-5 max-w-sm text-sm leading-relaxed text-white/60 sm:mb-6 sm:max-w-lg sm:text-base md:text-lg"
            style={{ animation: 'fadeSlideUp 0.8s ease 0.7s both' }}
          >
            From concept to launch — bold identity, refined motion, and design
            that earns attention.
          </p>
          <button
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:scale-105 sm:px-6 sm:py-3"
            style={{ animation: 'fadeSlideUp 0.8s ease 0.9s both' }}
          >
            See Our Work
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
