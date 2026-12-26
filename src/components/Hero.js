'use client'
import { useEffect, useState } from 'react'
import { personal } from '../data/portfolio'

const phrases = [
  'Software Developer.',
  'Full-Stack Developer.',
  'Backend Developer.',
  'Technology Enthusiast.',
]

export default function Hero() {
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [displayed, setDisplayed] = useState(phrases[0])
  const [reduceMotion, setReduceMotion] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduceMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (reduceMotion) return
    const target = phrases[phraseIdx]
    let timeout

    if (!deleting && displayed.length < target.length) {
      timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === target.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length - 1)), 45)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setPhraseIdx((i) => (i + 1) % phrases.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, phraseIdx, reduceMotion])

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center px-6 max-w-6xl mx-auto">
      {/* Ambient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-teal/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <p className="font-mono text-accent text-sm mb-4">
          Hi, I&apos;m
        </p>

        <h1 className="text-5xl sm:text-7xl font-semibold text-white mb-3">
          {personal.name}.
        </h1>

        <h2 className="text-3xl sm:text-5xl font-semibold text-ink-400 mb-6 grid">
          <span className="sr-only">{personal.title}</span>
          {/* Reserve space for every phrase at the current viewport width. */}
          {phrases.map((phrase) => (
            <span key={phrase} aria-hidden="true" className="invisible col-start-1 row-start-1">
              {"I'm a "}<span>{phrase}|</span>
            </span>
          ))}
          <span aria-hidden="true" className="col-start-1 row-start-1">
            {"I'm a "}
            <span className="text-white">
              {reduceMotion ? phrases[0] : displayed}
              <span className="text-accent animate-blink">|</span>
            </span>
          </span>
        </h2>

        <p className="max-w-xl text-ink-300 text-lg leading-relaxed mb-10">
          {personal.tagline}
        </p>

        <div className="flex flex-wrap gap-4 animate-fade-up animate-delay-400">
          <a
            href="#projects"
            className="bg-accent-cta text-white px-6 py-3 rounded font-mono text-sm hover:bg-accent-dark transition-colors"
          >
            Explore my work →
          </a>
          <a
            href="#contact"
            className="border border-ink-600 text-ink-200 px-6 py-3 rounded font-mono text-sm hover:border-accent hover:text-accent transition-colors"
          >
            Contact me
          </a>
        </div>

        {/* Social icons */}
        <div className="flex gap-6 mt-12 animate-fade-up animate-delay-500">
          <a href={personal.github} target="_blank" rel="noopener noreferrer"
            className="text-ink-400 hover:text-white transition-colors" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer"
            className="text-ink-400 hover:text-white transition-colors" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href={`mailto:${personal.email}`}
            className="text-ink-400 hover:text-white transition-colors" aria-label="Email">
            <MailIcon />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-ink-600" />
        <span className="font-mono text-xs text-ink-500">scroll</span>
      </div>
    </section>
  )
}

function GitHubIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  )
}
