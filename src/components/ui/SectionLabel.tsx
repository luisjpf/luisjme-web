import type { ReactNode } from 'react'

export default function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-cyan-400 mb-4">
      // {children}
    </p>
  )
}
