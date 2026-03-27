export interface ExperienceEntry {
  role: string
  company: string
  period: string
  description: string
  color: string
  accent: string
  logo: string
  logoHeight: string
  logoContainerClass?: string
}

export const EXPERIENCE: ExperienceEntry[] = [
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
