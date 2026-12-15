export interface ExperienceEntry {
  role: string
  company: string
  period: string
  description: string
  color: string
  accent: string
  logo?: string
  logoHeight?: string
  logoContainerClass?: string
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: 'Chief Technology Officer',
    company: 'MarkeDroid',
    period: 'May 2026 — Present',
    description:
      'Lead engineering and technology at an Estonian company applying AI to energy management across Europe; currently lead 10 engineers across multiple teams. Led company-wide AI adoption and implementation, including a fully AI-native engineering pipeline built at low cost.',
    color: 'from-emerald-500/20 to-cyan-500/20',
    accent: 'text-emerald-400',
  },
  {
    role: 'Co-founder & CTO',
    company: 'Talk Careers',
    period: 'Sep 2025 — Present',
    description:
      'Built an AI-native career platform for natural-language job discovery, profile intelligence and application workflows; owned product direction, architecture and delivery across RAG/vector search and LLM orchestration. Ran Claude Code-centered delivery loops across specs, UX, backend, infrastructure, analytics and documentation to compress build cycles.',
    color: 'from-cyan-500/20 to-emerald-500/20',
    accent: 'text-emerald-400',
    logo: '/company-logos/talk-careers-logo.png',
    logoHeight: 'h-7 sm:h-9',
  },
  {
    role: 'CTO',
    company: 'MindSpa (Synctuition / Beginning)',
    period: 'Feb 2020 — Jun 2026',
    description:
      'CTO (Jul 2021 – Jun 2026) · Lead Software Architect (Sep 2020 – Jul 2021) · Senior Software Engineer (Feb 2020 – Sep 2020). Led engineering for a portfolio of consumer wellness and social apps (mobile apps, web platforms and subscriptions) with a cross-functional organisation of up to 40 engineers and contractors. Scaled the products to $8M ARR and 250K subscribers at peak; contributed to 100% YoY user growth at peak, 30%+ MRR growth and 25%+ retention improvement, and launched two new apps. Reduced cloud/vendor spend by about 50%, cut production error rates from about 50% to about 1% and moved releases from every 6-8 weeks to weekly/bi-weekly.',
    color: 'from-cyan-500/20 to-violet-500/20',
    accent: 'text-cyan-400',
    logo: '/company-logos/mindspa-logo.png',
    logoHeight: 'h-7 sm:h-9',
  },
  {
    role: 'Head of Engineering (contract)',
    company: 'Beginning.com',
    period: 'Jun 2022 — Nov 2023',
    description:
      'Led a cross-functional team of engineers, designers and a product manager through to successful product launches; stayed hands-on in architecture and code review (Flutter, React, TypeScript, GraphQL, AWS, MongoDB). Improved sprint velocity by 40% by strengthening agile processes; conducted technical interviews and mentored engineers.',
    color: 'from-violet-500/20 to-cyan-500/20',
    accent: 'text-violet-400',
  },
  {
    role: 'Project Manager (contract)',
    company: 'My Gift Movie',
    period: 'Nov 2022 — Apr 2023',
    description:
      'Managed multi-company delivery of a movie-selling platform with subscriptions, gift cards and single-payment flows (React, TypeScript, Python, MySQL).',
    color: 'from-rose-500/20 to-violet-500/20',
    accent: 'text-rose-400',
  },
  {
    role: 'Software Engineer',
    company: 'HandCash (Bitcoin payments)',
    period: 'Sep 2019 — Feb 2020',
    description:
      'Built SDK demo apps and Flutter modules for faster asynchronous cryptographic signing in mobile wallet interactions.',
    color: 'from-rose-500/20 to-amber-500/20',
    accent: 'text-rose-400',
    logo: '/company-logos/handcash-logo-icon.png',
    logoHeight: 'h-8 sm:h-10',
  },
  {
    role: 'Chief Technology Officer',
    company: 'MonkeyCoin Exchange (crypto)',
    period: 'Nov 2017 — Sep 2019',
    description:
      'Built and led an engineering team of about 20 from inception to production operations; systems handled EUR 5M+ monthly trading volume. Delivered wallet infrastructure, hot/cold storage, KYC/AML workflows, privacy architecture, regulatory compliance features and Ethereum smart-contract capabilities; introduced OKRs. Formed B2B technical partnerships, advised government on crypto regulation and took part in acquisition negotiations at least twice.',
    color: 'from-violet-500/20 to-rose-500/20',
    accent: 'text-violet-400',
    logo: '/company-logos/monkeycoin-logo.png',
    logoHeight: 'h-8 sm:h-10',
  },
  {
    role: 'Co-founder; Chief Operations Officer',
    company: 'Oppous LLC',
    period: 'Jul 2009 — May 2017',
    description:
      'Consumer live-video and social platform. Co-founder; Chief Operations Officer (May 2014 – May 2017) · Senior Software Engineer (Jul 2009 – Aug 2012). Progressed from individual contributor to leading a 30-person distributed engineering organization; owned hiring, architecture, deployment, operations and B2B partnerships. Architected live video streaming and social platform infrastructure supporting 10,000 concurrent users, plus an Android camera module used by 50,000+ people in Latin America.',
    color: 'from-amber-500/20 to-cyan-500/20',
    accent: 'text-amber-400',
    logo: '/company-logos/oppous-logo.png',
    logoHeight: 'h-6 sm:h-8',
    logoContainerClass: 'bg-white/12 border-white/12',
  },
]
