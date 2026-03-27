export interface Article {
  title: string
  summary: string
  url: string
  platform: 'LinkedIn'
  date: string | null
  readingTime?: string
}

const ARTICLES: Article[] = [
  {
    title: 'AI-Native SDLC: A Starting Framework for Modern Engineering Teams',
    summary:
      'A practical framework for redesigning software development workflows around AI, with specification quality as the central artifact guiding both human engineers and AI coding assistants.',
    url: 'https://www.linkedin.com/pulse/ai-native-sdlc-starting-framework-modern-engineering-teams-palomo-uwerf',
    platform: 'LinkedIn',
    date: '2025-12-09',
    readingTime: '8 min read',
  },
  {
    title: 'Building Engineering Culture: The Process Sweet Spot (Chapter 6)',
    summary:
      'Finding the optimal balance between structure and flexibility when scaling engineering teams — RFC processes, Shape-Up hybrid methodology, process debt, and anti-patterns.',
    url: 'https://www.linkedin.com/pulse/building-engineering-culture-process-sweet-spot-chapter-luis-palomo-c5p8f',
    platform: 'LinkedIn',
    date: '2025-09-26',
    readingTime: '7 min read',
  },
  {
    title: 'Building Engineering Culture — Chapter 5: The Growth Framework',
    summary:
      'Engineer retention through career development: dual-track career systems, structured growth conversations, objective promotion processes, and common pitfalls.',
    url: 'https://www.linkedin.com/pulse/building-engineering-culture-chapter-5-growth-framework-luis-palomo-26gnf',
    platform: 'LinkedIn',
    date: '2025-09-15',
    readingTime: '7 min read',
  },
  {
    title: 'The Hidden Cost of Best Practices: Why Following the Playbook Can Break Your Startup',
    summary:
      'Critique of blindly copying startup "best practices," using the Spotify model as a cautionary tale and arguing for scale-appropriate engineering decisions.',
    url: 'https://www.linkedin.com/pulse/hidden-cost-best-practices-why-following-playbook-can-luis-palomo-t5iaf',
    platform: 'LinkedIn',
    date: '2025-08-13',
    readingTime: '6 min read',
  },
  {
    title: 'Engineering Resources as Budget: A Virtual Financial Framework for Technical Strategy and Planning',
    summary:
      'A framework for treating engineering capacity as an investment portfolio, making trade-offs in planning, meetings, tooling, and technical debt more explicit.',
    url: 'https://www.linkedin.com/pulse/engineering-resources-budget-virtual-financial-framework-luis-palomo-d3yof',
    platform: 'LinkedIn',
    date: null,
    readingTime: '8 min read',
  },
]

export default ARTICLES
