import { motion, useScroll, useTransform } from 'motion/react'
import { useRef, useState, useEffect, type ReactNode, type MouseEvent } from 'react'
import ARTICLES from './data/articles'

/* ═══════════════════════════════════════════
   Data
   ═══════════════════════════════════════════ */

const NAV_LINKS = ['About', 'Experience', 'Projects', 'Articles', 'Contact'] as const

const STATS = [
  { value: '15+', label: 'Years shipping software' },
  { value: '40+', label: 'Engineers led' },
  { value: '100%', label: 'YoY user growth at peak' },
  { value: '€5M+', label: 'Monthly transaction volume' },
]

const TECH_STACK = [
  'TypeScript', 'Python', 'Rust', 'React Native', 'Flutter',
  'Node.js', 'GCP', 'Firebase', 'PostgreSQL', 'MongoDB',
  'Docker', 'AI/LLM Engineering',
]

const EXPERIENCE = [
  {
    role: 'CTO / IT Director',
    company: 'Synctuition / MindSpa',
    period: 'Feb 2020 — Present',
    description:
      'Grew and led a mid-size cross-functional team shipping wellness and education products across iOS, Android, and Web. Doubled user base year-over-year, lifted MRR 30%+, and improved retention 25%+. Launched two new apps from zero. Cut cloud spend in half through FinOps discipline.',
    color: 'from-cyan-500/20 to-violet-500/20',
    accent: 'text-cyan-400',
    logo: '/company-logos/mindspa-logo.png',
    logoHeight: 'h-7 sm:h-9',
  },
  {
    role: 'Founder',
    company: 'Talk Careers',
    period: '2025 — Present',
    description:
      'Built an AI career coaching platform from scratch with domain-expert advisors. LLM-driven mock interviews, real-time answer scoring, and personalised prep plans — complex AI workflows running at scale on GCP. React and TypeScript frontend, full infrastructure and product ownership.',
    color: 'from-cyan-500/20 to-emerald-500/20',
    accent: 'text-emerald-400',
    logo: '/company-logos/talk-careers-logo.png',
    logoHeight: 'h-7 sm:h-9',
  },
  {
    role: 'CTO',
    company: 'MonkeyCoin Exchange',
    period: 'Nov 2017 — Sep 2019',
    description:
      'Took a crypto exchange from whiteboard to €5M+/month trading volume. Built the 20-person eng team, designed hot/cold wallet infrastructure, stood up KYC/AML pipelines, and wrote Ethereum smart contracts for token ops. Advised government bodies on crypto-asset regulation.',
    color: 'from-violet-500/20 to-rose-500/20',
    accent: 'text-violet-400',
    logo: '/company-logos/monkeycoin-logo.png',
    logoHeight: 'h-8 sm:h-10',
  },
  {
    role: 'Senior Software Engineer',
    company: 'HandCash Labs',
    period: 'Oct 2019 — Feb 2020',
    description:
      'IC role at a Bitcoin payments startup. Shipped cryptographic signing improvements that sped up payment flows, and built SDK demos to drive developer adoption.',
    color: 'from-rose-500/20 to-amber-500/20',
    accent: 'text-rose-400',
    logo: '/company-logos/handcash-logo-icon.png',
    logoHeight: 'h-8 sm:h-10',
  },
  {
    role: 'CTO & Co-Founder',
    company: 'Oppous LLC',
    period: 'Jul 2009 — May 2017',
    description:
      'Co-founded a consumer tech company and grew the engineering org from zero to 30. Shipped a live-streaming platform handling 10K concurrent viewers and a custom Android camera app used by 50K+ people across Latin America.',
    color: 'from-amber-500/20 to-cyan-500/20',
    accent: 'text-amber-400',
    logo: '/company-logos/oppous-logo.png',
    logoHeight: 'h-6 sm:h-8',
    logoContainerClass: 'bg-white/12 border-white/12',
  },
]

const PROJECTS: {
  title: string
  description: string
  tags: string[]
  url?: string
  private?: boolean
}[] = [
  {
    title: 'AgentMarket.sh',
    description: 'Registry and runtime for autonomous AI agents. Users discover, compose, and deploy agents that execute real-world workflows end-to-end.',
    tags: ['TypeScript', 'AI Agents', 'Node.js'],
  },
  {
    title: 'TxGate',
    description: 'Sub-second transaction gateway for crypto exchanges — handles settlement, compliance checks, and hot-wallet signing in a single pipeline.',
    tags: ['Rust', 'PostgreSQL', 'Fintech'],
    url: 'https://github.com/luisjpf/txgate',
  },
  {
    title: 'Alpaca SDK',
    description: 'Thin TypeScript wrapper around the Alpaca trading API. Market data streaming, order execution, and portfolio queries with full type safety.',
    tags: ['TypeScript', 'SDK', 'Finance'],
    url: 'https://github.com/luisjpf/alpaca-sdk-ts',
  },
  {
    title: 'Seidrum',
    description: 'Always-on personal agent kernel. Rust core with NATS JetStream for event routing, ArangoDB for long-term memory, and a plugin system so agents can be written in any language.',
    tags: ['Rust', 'AI Agents', 'Event-Driven', 'Knowledge Graph'],
    url: 'https://github.com/seidrum/seidrum',
  },
  {
    title: 'Tentaclia',
    description: 'Spatial knowledge graph with built-in AI that surfaces explicit relationships and hidden patterns. Explainable, traceable results with fuzzy queries and typo tolerance — currently in private research.',
    tags: ['Rust', 'Knowledge Graph', 'Explainable AI', 'Private Research'],
    private: true,
  },
  {
    title: 'Infrahub TypeScript SDK',
    description: 'Idiomatic TypeScript client for Infrahub — mirrors the Python SDK so frontend and infra teams share the same graph queries.',
    tags: ['TypeScript', 'SDK', 'Infra'],
    url: 'https://github.com/luisjpf/infrahub-sdk-ts',
  },
]

/* ═══════════════════════════════════════════
   Animation presets
   ═══════════════════════════════════════════ */

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 as const },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
}

const stagger = (i: number) => ({
  ...fadeUp,
  transition: { ...fadeUp.transition, delay: i * 0.1 },
})

/* ═══════════════════════════════════════════
   App
   ═══════════════════════════════════════════ */

function App() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="grain min-h-screen">
      {/* ── Navbar ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0f0f1a]/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="group flex items-center gap-1">
            <span className="text-xl font-bold tracking-tight">Luis</span>
            <span className="text-xl font-bold gradient-text">JP</span>
            <span className="text-xl font-bold tracking-tight">F</span>
          </a>

          <ul className="hidden gap-8 text-sm font-medium sm:flex">
            {NAV_LINKS.map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  className="relative py-1 text-slate-400 hover:text-white transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile toggle */}
          <button
            className="sm:hidden p-2 text-slate-400 hover:text-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileOpen ? (
                <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="sm:hidden bg-[#0f0f1a]/95 backdrop-blur-xl border-b border-white/5 px-6 pb-4"
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-slate-300 hover:text-white transition-colors border-b border-white/5 last:border-0"
              >
                {l}
              </a>
            ))}
          </motion.div>
        )}
      </header>

      {/* ── Hero ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />
          <div className="absolute top-1/3 -right-20 w-[400px] h-[400px] rounded-full bg-violet-500/10 blur-[100px]" />
          <div className="absolute bottom-0 left-1/3 w-[300px] h-[300px] rounded-full bg-rose-500/8 blur-[80px]" />
        </div>

        {/* Grid pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative mx-auto max-w-6xl px-6 py-32 w-full"
        >
          <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between">
            {/* Text */}
            <motion.div
              className="max-w-2xl text-center lg:text-left"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-400 mb-6"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Based in Tallinn, Estonia
              </motion.div>

              <h1 className="text-4xl font-extrabold tracking-tight leading-[1.1] sm:text-5xl lg:text-6xl xl:text-7xl">
                <span className="block text-white">I build teams</span>
                <span className="block text-white">that ship</span>
                <span className="block gradient-text">great software.</span>
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
                CTO & engineering leader. 15+ years turning early-stage ideas into products used by millions — from fintech to wellness to AI.
              </p>

              {/* CTA buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <a
                  href="#contact"
                  className="group relative inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:shadow-cyan-500/40 hover:scale-[1.02]"
                >
                  Get in touch
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="transition-transform group-hover:translate-x-0.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
                <a
                  href="https://github.com/luisjpf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-300 transition-all duration-300 hover:bg-white/10 hover:text-white hover:border-white/20"
                >
                  <GithubIcon size={16} />
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/luis-palomo-f"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-300 transition-all duration-300 hover:bg-white/10 hover:text-white hover:border-white/20"
                >
                  <LinkedInIcon size={16} />
                  LinkedIn
                </a>
                <a
                  href="/Luis_Palomo_Fleming_CV_public.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-300 transition-all duration-300 hover:bg-white/10 hover:text-white hover:border-white/20"
                >
                  <DownloadIcon size={16} />
                  CV
                </a>
              </div>
            </motion.div>

            {/* Portrait placeholder */}
            <motion.div
              className="flex-shrink-0"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative">
                {/* Decorative ring */}
                <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-cyan-500/30 via-violet-500/30 to-rose-500/30 blur-xl animate-pulse" />
                <div className="relative w-52 h-52 sm:w-60 sm:h-60 lg:w-72 lg:h-72 rounded-full border border-white/10 overflow-hidden shadow-2xl ring-1 ring-white/10">
                  <img
                    src="/luis-portrait.jpg"
                    alt="Luis J Palomo Fleming — CTO and engineering leader based in Tallinn"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: 'center 15%' }}
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats row */}
          <motion.div
            className="mt-20 grid grid-cols-2 gap-6 sm:grid-cols-4"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {STATS.map((s) => (
              <div key={s.label} className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-extrabold gradient-text">{s.value}</div>
                <div className="mt-1 text-sm text-slate-500">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="w-5 h-8 rounded-full border-2 border-white/20 flex items-start justify-center p-1"
          >
            <div className="w-1 h-2 rounded-full bg-white/40" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── About ── */}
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

      {/* ── Experience ── */}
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
                    <div className={`flex items-center justify-center rounded-lg mb-4 h-14 sm:h-16 px-5 w-fit bg-white/[0.06] border border-white/[0.04] ${exp.logoContainerClass ?? ''}`}>
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        className={`object-contain max-w-[180px] sm:max-w-[220px] ${exp.logoHeight}`}
                      />
                    </div>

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

      {/* ── Projects ── */}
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

      {/* ── Articles ── */}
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

      {/* ── Contact ── */}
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

      {/* ── Footer ── */}
      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Luis J Palomo Fleming</p>
          <div className="flex items-center gap-4">
            <a href="https://github.com/luisjpf" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <GithubIcon size={16} />
            </a>
            <a href="https://linkedin.com/in/luis-palomo-f" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <LinkedInIcon size={16} />
            </a>
            <a href="mailto:luis@luisj.me" className="hover:text-white transition-colors">
              <MailIcon size={16} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

/* ═══════════════════════════════════════════
   Components
   ═══════════════════════════════════════════ */

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-cyan-400 mb-4">
      // {children}
    </p>
  )
}

function GlowCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  function handleMouse(e: MouseEvent) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
  }

  return (
    <div ref={ref} onMouseMove={handleMouse} className={`glow-card ${className}`}>
      {children}
    </div>
  )
}

/* ── Icons ── */

function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function DownloadIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  )
}

function MailIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

export default App
