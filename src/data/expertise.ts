import { curated } from './projects';
import { projectHref } from '../lib/site';

/**
 * Engineering atlas. Every skill points at the work that shows it — a project, a paper, a course
 * or a role. A skill with nothing behind it does not belong here (see docs/CONTENT-INVENTORY.md
 * for skills listed in the brief that are waiting for evidence).
 */
export const targets = [
  ...curated.map((p) => ({ id: p.id, title: p.title, kicker: p.domain, href: projectHref(p) })),
  { id: 'papers', title: 'IEEE papers', kicker: 'Research · energy systems', href: '/research/' },
  { id: 'certs', title: 'Certifications', kicker: 'NPTEL (IIT Kharagpur, Madras, Roorkee) · OpenCV', href: '/journey/#certifications' },
  { id: 'samiti', title: 'Hindi Samiti', kicker: 'Editorial leadership', href: '/journey/#leadership' },
];

export const atlas: { skill: string; group: string; targets: string[] }[] = [
  { skill: 'Python', group: 'AI & machine learning', targets: ['image-captioning', 'seva-setu', 'sentinel', 'episense', 'dhakad-trading', 'medivault'] },
  { skill: 'PyTorch', group: 'AI & machine learning', targets: ['image-captioning'] },
  { skill: 'Deep learning (CNN / RNN)', group: 'AI & machine learning', targets: ['image-captioning'] },
  { skill: 'Computer vision · OpenCV', group: 'AI & machine learning', targets: ['image-captioning', 'certs'] },
  { skill: 'NLP (deep learning)', group: 'AI & machine learning', targets: ['image-captioning', 'certs'] },
  { skill: 'Model evaluation', group: 'AI & machine learning', targets: ['image-captioning', 'sentinel', 'episense', 'medivault', 'seva-setu'] },
  { skill: 'Gradient boosting (XGBoost)', group: 'AI & machine learning', targets: ['sentinel', 'episense'] },
  { skill: 'Online learning & drift detection', group: 'AI & machine learning', targets: ['sentinel'] },
  { skill: 'Feature selection', group: 'AI & machine learning', targets: ['papers'] },

  { skill: 'RAG', group: 'Generative & agentic AI', targets: ['medivault'] },
  { skill: 'Embeddings & semantic search', group: 'Generative & agentic AI', targets: ['medivault'] },
  { skill: 'Hybrid retrieval & reranking', group: 'Generative & agentic AI', targets: ['medivault'] },
  { skill: 'MCP / tool use', group: 'Generative & agentic AI', targets: ['seva-setu'] },
  { skill: 'LLM safety guards', group: 'Generative & agentic AI', targets: ['medivault', 'seva-setu'] },
  { skill: 'Agent evaluation', group: 'Generative & agentic AI', targets: ['seva-setu'] },

  { skill: 'pandas / NumPy', group: 'Data science & analytics', targets: ['episense', 'dhakad-trading', 'image-captioning'] },
  { skill: 'Time-series & backtesting', group: 'Data science & analytics', targets: ['episense', 'dhakad-trading'] },
  { skill: 'R', group: 'Data science & analytics', targets: ['certs'] },
  { skill: 'Business intelligence', group: 'Data science & analytics', targets: ['certs'] },
  { skill: 'AI for economics', group: 'Data science & analytics', targets: ['certs'] },
  { skill: 'Data visualisation', group: 'Data science & analytics', targets: ['sentinel', 'episense', 'stockgyan', 'dhakad-trading'] },

  { skill: 'TypeScript / Node.js', group: 'Software engineering', targets: ['medivault'] },
  { skill: 'React / Next.js', group: 'Software engineering', targets: ['medivault', 'sentinel', 'stockgyan'] },
  { skill: 'FastAPI / Flask', group: 'Software engineering', targets: ['sentinel', 'dhakad-trading', 'seva-setu'] },
  { skill: 'OAuth & sessions', group: 'Software engineering', targets: ['seva-setu', 'medivault'] },
  { skill: 'Queues & workers', group: 'Software engineering', targets: ['medivault'] },
  { skill: 'WebGL / Three.js', group: 'Software engineering', targets: ['somato3d'] },

  { skill: 'PostgreSQL & RLS', group: 'Infrastructure & databases', targets: ['medivault', 'seva-setu'] },
  { skill: 'Valkey (Redis)', group: 'Infrastructure & databases', targets: ['medivault'] },
  { skill: 'Docker & Caddy', group: 'Infrastructure & databases', targets: ['medivault', 'seva-setu'] },
  { skill: 'Cloud deployment (GCP)', group: 'Infrastructure & databases', targets: ['seva-setu'] },
  { skill: 'Testing & observability', group: 'Infrastructure & databases', targets: ['medivault'] },

  { skill: 'Research', group: 'Professional', targets: ['papers'] },
  { skill: 'Technical writing', group: 'Professional', targets: ['medivault', 'seva-setu', 'image-captioning'] },
  { skill: 'Editorial leadership', group: 'Professional', targets: ['samiti'] },
  { skill: 'Requirements analysis', group: 'Professional', targets: ['seva-setu', 'medivault'] },
];
