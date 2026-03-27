export interface Project {
  title: string
  description: string
  tags: string[]
  url?: string
  private?: boolean
}

export const PROJECTS: Project[] = [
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
