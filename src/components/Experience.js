import { experience } from '../data/portfolio'
import Reveal from './Reveal.js'

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-6xl mx-auto">
      <Reveal>
        <p className="section-label mb-3">04. Experience</p>
        <h2 className="text-3xl font-semibold text-white mb-12">Where I&apos;ve worked</h2>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-4 top-2 bottom-2 w-px bg-ink-700 hidden sm:block" />

          <div className="space-y-10">
            {experience.map((job, i) => (
              <div key={i} className="relative sm:pl-12">
                {/* Dot */}
                <div className="hidden sm:flex absolute left-0 top-1.5 w-8 h-8 rounded-full border-2 border-accent bg-ink-900 items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                </div>

                <div className="bg-ink-800 border border-ink-700 rounded-xl p-6 card-hover">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-white font-semibold">{job.role}</h3>
                      <p className="text-accent text-sm font-mono">{job.company}</p>
                    </div>
                    <span className="text-ink-500 text-xs font-mono whitespace-nowrap">{job.period}</span>
                  </div>

                  <p className="text-ink-300 text-sm leading-relaxed">{job.description}</p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {job.tags.map((tag) => (
                      <span key={tag}
                        className="text-xs font-mono text-accent bg-accent/10 border border-accent/20 px-2.5 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}