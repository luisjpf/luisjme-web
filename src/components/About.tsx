import { motion } from 'motion/react'
import { TECH_STACK } from '../data/stats'
import { fadeUp, stagger } from './ui/animations'
import SectionLabel from './ui/SectionLabel'

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-4xl px-6">
        <motion.div {...fadeUp}>
          <SectionLabel>About</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-8">
            Technical depth<br className="hidden sm:block" />
            <span className="gradient-text">meets team craft.</span>
          </h2>
          <div className="grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3 space-y-4 text-slate-400 leading-relaxed">
              <p>
                I've taken four companies from founding-stage eng teams to production-grade organisations — hiring, architecting, and shipping alongside the people I lead. The largest grew to 40 engineers; the systems we built handle millions of users and €5M+ in monthly volume.
              </p>
              <p>
                I still write code every day. The CTO title doesn't change that. It just means I also care deeply about hiring the right people, picking the right bets, and making sure the infrastructure bill doesn't eat the margin.
              </p>
            </div>
            <div className="lg:col-span-2">
              <p className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-4">Tech I work with</p>
              <div className="flex flex-wrap gap-2">
                {TECH_STACK.map((t, i) => (
                  <motion.span
                    key={t}
                    {...stagger(i)}
                    className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors duration-200 cursor-default"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
