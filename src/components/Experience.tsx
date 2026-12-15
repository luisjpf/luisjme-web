import { motion } from 'motion/react'
import { EXPERIENCE } from '../data/experience'
import { fadeUp, stagger } from './ui/animations'
import SectionLabel from './ui/SectionLabel'

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 bg-[#0a0a16]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-4xl px-6">
        <motion.div {...fadeUp}>
          <SectionLabel>Experience</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-12">
            Where I've made <span className="gradient-text">impact.</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/40 via-violet-500/40 to-amber-500/40 hidden md:block" />

          <div className="space-y-10 md:pl-10">
            {EXPERIENCE.map((exp, i) => (
              <motion.div key={exp.company} {...stagger(i)}>
                <div
                  className={`relative rounded-xl border border-white/5 bg-gradient-to-r ${exp.color} p-5 sm:p-6 hover:border-white/10 transition-all duration-300`}
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[46px] top-8 hidden md:flex items-center justify-center">
                    <div className={`w-3 h-3 rounded-full ${exp.accent} bg-current shadow-lg`} />
                  </div>

                  {/* Logo banner */}
                  {exp.logo && (
                    <div className={`flex items-center justify-center rounded-lg mb-4 h-14 sm:h-16 px-5 w-fit bg-white/[0.06] border border-white/[0.04] ${exp.logoContainerClass ?? ''}`}>
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        className={`object-contain max-w-[180px] sm:max-w-[220px] ${exp.logoHeight}`}
                      />
                    </div>
                  )}

                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white leading-snug">{exp.role}</h3>
                      <p className={`text-sm font-semibold ${exp.accent}`}>{exp.company}</p>
                    </div>
                    <span className="text-sm text-slate-500 font-mono whitespace-nowrap mt-1 sm:mt-0">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-2.5 text-slate-400 leading-relaxed">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
