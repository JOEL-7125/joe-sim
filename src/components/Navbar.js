'use client'
import { useState, useEffect } from 'react'
import { personal } from '../data/portfolio'

const links = [
  { href: '#about',      label: 'About' },
  { href: '#skills',     label: 'Skills' },
  { href: '#projects',   label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact',    label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-ink-900/90 backdrop-blur-md border-b border-ink-700/50' : 'bg-transparent'
    }`}>
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <a href="#hero" className="font-mono text-sm font-medium text-white hover:text-accent transition-colors">
          <span className="text-orange-500 font-bold">&gt;</span> {personal.name.split(' ')[0].toLowerCase()}<span className="text-accent animate-blink">_</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-8">
          {links.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono text-xs text-ink-300 hover:text-white transition-colors tracking-wide"
              >
                <span className="text-accent mr-1">{String(i + 1).padStart(2, '0')}.</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Resume CTA */}
        <a
          href={personal.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex items-center gap-2 font-mono text-xs border border-accent text-accent px-4 py-2 rounded hover:bg-accent/10 transition-colors"
        >
          Resume ↗
        </a>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-ink-300 hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          type="button"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-ink-800 border-b border-ink-700 px-6 py-4">
          <ul className="flex flex-col gap-4">
            {links.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-mono text-sm text-ink-300 hover:text-white transition-colors"
                >
                  <span className="text-accent mr-2">{String(i + 1).padStart(2, '0')}.</span>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex font-mono text-xs border border-accent text-accent px-4 py-2 rounded hover:bg-accent/10 transition-colors"
              >
                Resume ↗
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
