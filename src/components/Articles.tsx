import { motion } from 'motion/react'
import ARTICLES from '../data/articles'
import { fadeUp, stagger } from './ui/animations'
import SectionLabel from './ui/SectionLabel'
import GlowCard from './ui/GlowCard'
import { LinkedInIcon } from './ui/Icons'

export default function Articles() {
  return (
    <section id="articles" className="relative py-28 bg-[#0a0a16]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-5xl px-6">
        <motion.div {...fadeUp}>
          <SectionLabel>Articles</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
            Recent <span className="gradient-text">writing.</span>
          </h2>
          <p className="text-slate-400 text-base leading-relaxed mb-12 max-w-2xl">
            Long-form thinking on engineering leadership, technical strategy,
            and the decisions that shape product teams.
          </p>
        </motion.div>

        <div className="space-y-5">
          {ARTICLES.map((a, i) => (
            <motion.a
              key={a.url}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              {...stagger(i)}
              className="block"
            >
              <GlowCard className="rounded-2xl border border-white/5 bg-[#13132a]/80 px-8 py-6 hover:border-cyan-500/20 transition-all duration-300 group">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-3 mb-3">
                      {a.date && (
                        <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
                          {new Date(a.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </span>
                      )}
                      {a.date && a.readingTime && (
                        <span className="text-slate-700">&middot;</span>
                      )}
                      {a.readingTime && (
                        <span className="text-xs font-mono text-slate-500">{a.readingTime}</span>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors duration-200 leading-snug tracking-tight">
                      {a.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400 leading-relaxed">{a.summary}</p>
                  </div>
                  <span className="mt-8 hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 group-hover:text-cyan-400 transition-colors duration-200 shrink-0">
                    Read
                    <svg
                      width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 bg-white/5 rounded-full px-3 py-1">
                    <LinkedInIcon size={12} />
                    {a.platform}
                  </span>
                </div>
              </GlowCard>
            </motion.a>
          ))}
        </div>

        <motion.div {...fadeUp} className="mt-10 text-center">
          <a
            href="https://linkedin.com/in/luis-palomo-f"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-mono text-slate-400 hover:text-cyan-300 transition-colors duration-200"
          >
            <LinkedInIcon size={16} />
            View profile on LinkedIn
            <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
