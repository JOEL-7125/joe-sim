import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16 text-center">
      <div className="max-w-lg">
        <p className="section-label mb-4">Error / 404</p>
        <p aria-hidden="true" className="gradient-text font-mono text-7xl sm:text-9xl font-bold mb-6">404</p>
        <h1 className="text-3xl sm:text-4xl font-semibold text-white mb-4">Page not found.</h1>
        <p className="text-ink-200 mb-8">The page you’re looking for may have moved or no longer exists.</p>
        <Link href="/" className="inline-block bg-accent-dark hover:bg-accent text-white px-6 py-3 rounded font-mono text-sm transition-colors">
          ← Back to portfolio
        </Link>
      </div>
    </main>
  )
}
