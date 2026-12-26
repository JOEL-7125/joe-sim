import Image from 'next/image'
import { personal, education } from '../data/portfolio'
import Reveal from './Reveal.js'

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <Reveal>
        <p className="section-label mb-3">01. About me</p>
        <h2 className="text-3xl font-semibold text-white mb-12">About Me</h2>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="grid md:grid-cols-5 gap-12 items-start">

          {/* Bio column */}
          <div className="md:col-span-3 space-y-4">
            {personal.bio.split('\n').filter(Boolean).map((para, i) => (
              <p key={i} className="text-ink-300 leading-relaxed">{para.trim()}</p>
            ))}

            <div className="pt-4 grid grid-cols-2 gap-4">
              <InfoItem label="Location" value={personal.location} />
              <InfoItem label="Degree" value={education.degree.split(' in ')[0]} />
              <InfoItem label="Field" value={education.degree.split(' in ')[1]} />
              <InfoItem label="Year" value={education.year} />
            </div>
          </div>

          {/* Avatar + education card */}
          <div className="md:col-span-2 flex flex-col gap-6">

            {/* Avatar */}
            <div className="relative w-48 h-48 mx-auto md:mx-0">
              <Image
                src="/avatar.jpg"
                alt="Joel Simon"
                width={384}
                height={384}
                sizes="192px"
                className="w-full h-full object-cover rounded-2xl"
              />
              {/* decorative corner */}
              <div className="absolute -bottom-2 -right-2 w-full h-full border-2 border-accent/20 rounded-2xl -z-10" />
            </div>

            {/* Education card */}
            <div className="bg-ink-800 border border-ink-700 rounded-xl p-5">
              <p className="font-mono text-xs text-accent mb-3 tracking-widest uppercase">Education</p>
              <p className="text-white font-medium">{education.institution}</p>
              <p className="text-ink-300 text-sm mt-1">{education.degree}</p>
              <p className="text-ink-400 text-xs font-mono mt-2">{education.year} · GPA {education.gpa}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {education.courses.slice(0, 4).map((c) => (
                  <span key={c} className="text-xs font-mono text-ink-400 bg-ink-700 px-2 py-1 rounded">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

function InfoItem({ label, value }) {
  return (
    <div>
      <p className="text-xs font-mono text-ink-500 uppercase tracking-wider">{label}</p>
      <p className="text-ink-200 text-sm mt-0.5">{value}</p>
    </div>
  )
}
