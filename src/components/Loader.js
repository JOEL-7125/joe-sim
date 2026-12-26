'use client'
import { useEffect, useState } from 'react'

export default function Loader() {
  const [done, setDone] = useState(false)
  const [hide, setHide] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setDone(true), 300)
    const t2 = setTimeout(() => setHide(true), 600)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  if (hide) return null

  return (
    <div aria-hidden="true" className={`fixed inset-0 z-[100] bg-[#0a0a0a] flex flex-col items-center justify-center motion-reduce:hidden transition-opacity duration-300 ${done ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <p className="font-mono text-[#7c6cfc] text-sm mb-4 tracking-widest">&gt; loading portfolio</p>
      <div className="flex gap-2">
        {[0,1,2,3].map(i => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-[#7c6cfc]"
            style={{ animation: `bounce 0.8s ease infinite`, animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
    </div>
  )
}