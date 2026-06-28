'use client'
import { useState } from 'react'
import { projects } from '../data/portfolio'

export default function Projects() {
  const [showAll, setShowAll] = useState(false)
  const featured   = projects.filter((p) => p.featured)
  const additional = projects.filter((p) => !p.featured)
  const visible    = showAll ? additional : additional.slice(0, 0)

  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <p className="section-label mb-3">03. Projects</p>
      <h2 className="text-3xl font-semibold text-white mb-4">Things I&apos;ve built</h2>
      <p className="text-ink-400 mb-12 max-w-lg">
        A selection of projects — from full-stack apps to ML pipelines. Each one taught me something new.
      </p>

      {/* Featured grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {featured.map((project) => (
          <ProjectCard key={project.title} project={project} featured />
        ))}
      </div>

      {/* Additional / other projects */}
      {additional.length > 0 && (
        <>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-ink-700" />
            <span className="text-ink-500 text-sm font-mono">Other projects</span>
            <div className="flex-1 h-px bg-ink-700" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {additional.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}

function ProjectCard({ project, featured }) {
  return (
    <div className={`group bg-ink-800 border border-ink-700 rounded-xl flex flex-col card-hover ${
      featured ? 'p-6' : 'p-5'
    }`}>
      {/* Top bar */}
      <div className="flex items-center justify-between mb-4">
        <FolderIcon />
        <div className="flex gap-3">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
               className="text-ink-400 hover:text-white transition-colors" aria-label="GitHub">
              <GitHubIcon />
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer"
               className="text-ink-400 hover:text-accent transition-colors" aria-label="Live demo">
              <ExternalIcon />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <h3 className="text-white font-semibold mb-2 group-hover:text-accent transition-colors">
        {project.title}
      </h3>
      <p className="text-ink-400 text-sm leading-relaxed flex-1">
        {project.description}
      </p>

      {project.highlight && (
        <div className="mt-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-teal flex-shrink-0" />
          <span className="text-xs text-teal font-mono">{project.highlight}</span>
        </div>
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-4">
        {project.tags.map((tag) => (
          <span key={tag} className="text-xs font-mono text-ink-400">{tag}</span>
        ))}
      </div>
    </div>
  )
}

function FolderIcon() {
  return (
    <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  )
}
