import { personal } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-ink-800">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-ink-500">
          Designed &amp; built by{' '}
          <span className="text-accent">{personal.name}</span>
        </p>
        <p className="font-mono text-xs text-ink-600">
          Built with Next.js &amp; Tailwind CSS · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
