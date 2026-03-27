import { motion } from 'motion/react'
import { fadeUp } from './ui/animations'
import SectionLabel from './ui/SectionLabel'
import { GithubIcon, LinkedInIcon, MailIcon } from './ui/Icons'

export default function Contact() {
  return (
    <section id="contact" className="relative py-28">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-2xl px-6 text-center">
        <motion.div {...fadeUp}>
          <SectionLabel>Contact</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-6">
            Let's build something <span className="gradient-text">great.</span>
          </h2>
          <p className="text-lg text-slate-400 mb-10 max-w-lg mx-auto">
            Open to CTO and Head of Engineering roles, advisory work, and technical partnerships.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:luis@luisj.me"
              className="group relative inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:shadow-cyan-500/40 hover:scale-[1.02]"
            >
              <MailIcon size={16} />
              luis@luisj.me
            </a>
            <a
              href="https://github.com/luisjpf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-all duration-200"
            >
              <GithubIcon size={16} />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/luis-palomo-f"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-all duration-200"
            >
              <LinkedInIcon size={16} />
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
