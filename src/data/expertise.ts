/**
 * Expertise is stated as what I do, and every area and skill points at the projects that show it.
 * A skill with no project behind it does not belong in this file.
 */
export const expertise = [
  {
    id: 'genai',
    title: 'Retrieval & agentic systems',
    text: 'Retrieval-augmented generation with measured recall, MCP servers that sign users in properly, and guards that live on the server rather than in the prompt.',
    projects: ['medivault', 'seva-setu'],
  },
  {
    id: 'ml',
    title: 'Model building & evaluation',
    text: 'Training and decoding deep models, choosing checkpoints on held-out data, and writing evaluations — golden sets, persona suites, walk-forward tests — that are allowed to fail.',
    projects: ['image-captioning', 'medivault', 'dhakad-trading'],
  },
  {
    id: 'data',
    title: 'Data platforms & analytics',
    text: 'PostgreSQL schemas with row-level security and append-only history, market-data collection and backfill, indicator and option-chain analytics.',
    projects: ['medivault', 'dhakad-trading'],
  },
  {
    id: 'software',
    title: 'Backend & systems engineering',
    text: 'Policy-checked APIs, sessions and CSRF, queues and outboxes, observability, load and soak testing, and deployments small enough to run on a free VM.',
    projects: ['medivault', 'seva-setu', 'somato3d'],
  },
] as const;

/** Engineering Atlas: select a skill, see the work that demonstrates it. */
export const atlas: { skill: string; group: string; projects: string[] }[] = [
  { skill: 'RAG', group: 'Generative AI', projects: ['medivault'] },
  { skill: 'Hybrid retrieval & reranking', group: 'Generative AI', projects: ['medivault'] },
  { skill: 'Retrieval evaluation', group: 'Generative AI', projects: ['medivault'] },
  { skill: 'MCP / tool use', group: 'Generative AI', projects: ['seva-setu'] },
  { skill: 'LLM safety guards', group: 'Generative AI', projects: ['medivault', 'seva-setu'] },
  { skill: 'Agent evaluation', group: 'Generative AI', projects: ['seva-setu'] },
  { skill: 'PyTorch', group: 'Machine learning', projects: ['image-captioning'] },
  { skill: 'CNN / RNN', group: 'Machine learning', projects: ['image-captioning'] },
  { skill: 'Beam search', group: 'Machine learning', projects: ['image-captioning'] },
  { skill: 'Backtesting', group: 'Data science', projects: ['dhakad-trading'] },
  { skill: 'Time-series indicators', group: 'Data science', projects: ['dhakad-trading'] },
  { skill: 'pandas / NumPy', group: 'Data science', projects: ['dhakad-trading', 'image-captioning'] },
  { skill: 'PostgreSQL & RLS', group: 'Data platforms', projects: ['medivault', 'seva-setu'] },
  { skill: 'Audit & consent models', group: 'Data platforms', projects: ['medivault', 'seva-setu'] },
  { skill: 'Node.js / TypeScript', group: 'Software', projects: ['medivault'] },
  { skill: 'Python APIs', group: 'Software', projects: ['seva-setu', 'dhakad-trading'] },
  { skill: 'OAuth & sessions', group: 'Software', projects: ['seva-setu', 'medivault'] },
  { skill: 'Queues & workers', group: 'Software', projects: ['medivault'] },
  { skill: 'Docker & Caddy', group: 'Infrastructure', projects: ['medivault', 'seva-setu'] },
  { skill: 'Observability', group: 'Infrastructure', projects: ['medivault'] },
  { skill: 'Load & E2E testing', group: 'Infrastructure', projects: ['medivault'] },
  { skill: 'WebGL / Three.js', group: 'Software', projects: ['somato3d'] },
];
