import { motion } from 'motion/react'
import { PROJECTS } from '../data/projects'
import { fadeUp, stagger } from './ui/animations'
import SectionLabel from './ui/SectionLabel'
import GlowCard from './ui/GlowCard'

export default function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-6xl px-6">
        <motion.div {...fadeUp}>
          <SectionLabel>Projects</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-12">
            Selected <span className="gradient-text">work.</span>
          </h2>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => {
            const isLinked = !p.private && p.url
            const card = (
              <GlowCard className="h-full rounded-xl border border-white/5 bg-[#13132a]/80 p-6 hover:border-white/10 transition-all duration-300 group">
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors duration-200">
                    {p.title}
                  </h3>
                  {p.private ? (
                    <svg
                      width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                      className="text-slate-600 mt-1 flex-shrink-0"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0110 0v4" />
                    </svg>
                  ) : (
                    <svg
                      width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                      className="text-slate-600 group-hover:text-cyan-400 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 mt-1 flex-shrink-0"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                    </svg>
                  )}
                </div>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className={`text-xs font-mono rounded px-2 py-0.5 ${t === 'Private Research' ? 'text-amber-400/70 bg-amber-500/10' : 'text-slate-500 bg-white/5'}`}>
                      {t}
                    </span>
                  ))}
                </div>
              </GlowCard>
            )
            return (
              <motion.div key={p.title} {...stagger(i)}>
                {isLinked ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="block h-full">
                    {card}
                  </a>
                ) : card}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
