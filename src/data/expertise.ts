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
  { skill: 'Python', group: 'AI & machine learning', targets: ['seva-setu', 'medivault', 'latentalpha', 'pharmatrix', 'sentinel', 'episense', 'image-captioning', 'dhakad-trading'] },
  { skill: 'PyTorch', group: 'AI & machine learning', targets: ['pharmatrix', 'image-captioning'] },
  { skill: 'scikit-learn', group: 'AI & machine learning', targets: ['latentalpha', 'pharmatrix', 'sentinel'] },
  { skill: 'Deep learning (CNN / RNN)', group: 'AI & machine learning', targets: ['image-captioning'] },
  { skill: 'Computer vision · OpenCV', group: 'AI & machine learning', targets: ['image-captioning', 'certs'] },
  { skill: 'NLP (deep learning)', group: 'AI & machine learning', targets: ['image-captioning', 'certs'] },
  { skill: 'Graph neural networks', group: 'AI & machine learning', targets: ['pharmatrix'] },
  { skill: 'Model evaluation', group: 'AI & machine learning', targets: ['seva-setu', 'medivault', 'latentalpha', 'pharmatrix', 'sentinel', 'episense', 'image-captioning'] },
  { skill: 'Gradient boosting (XGBoost, LightGBM)', group: 'AI & machine learning', targets: ['latentalpha', 'pharmatrix', 'sentinel', 'episense'] },
  { skill: 'Online learning & drift detection', group: 'AI & machine learning', targets: ['sentinel'] },
  { skill: 'Feature selection', group: 'AI & machine learning', targets: ['latentalpha', 'papers'] },
  { skill: 'Evolutionary search (DEAP)', group: 'AI & machine learning', targets: ['latentalpha'] },
  { skill: 'Explainability (SHAP)', group: 'AI & machine learning', targets: ['latentalpha', 'sentinel'] },

  { skill: 'RAG', group: 'Generative & agentic AI', targets: ['medivault'] },
  { skill: 'Embeddings & semantic search', group: 'Generative & agentic AI', targets: ['medivault'] },
  { skill: 'Hybrid retrieval & reranking', group: 'Generative & agentic AI', targets: ['medivault'] },
  { skill: 'MCP / tool use', group: 'Generative & agentic AI', targets: ['seva-setu'] },
  { skill: 'LLM safety guards', group: 'Generative & agentic AI', targets: ['seva-setu', 'medivault'] },
  { skill: 'Agent evaluation', group: 'Generative & agentic AI', targets: ['seva-setu'] },

  { skill: 'pandas / NumPy', group: 'Data science & analytics', targets: ['episense', 'image-captioning', 'dhakad-trading'] },
  { skill: 'Polars & DuckDB', group: 'Data science & analytics', targets: ['latentalpha'] },
  { skill: 'Time-series & backtesting', group: 'Data science & analytics', targets: ['latentalpha', 'episense', 'dhakad-trading'] },
  { skill: 'Statistical inference', group: 'Data science & analytics', targets: ['latentalpha'] },
  { skill: 'Portfolio optimisation', group: 'Data science & analytics', targets: ['latentalpha'] },
  { skill: 'Knowledge graphs', group: 'Data science & analytics', targets: ['medivault', 'pharmatrix'] },
  { skill: 'R', group: 'Data science & analytics', targets: ['certs'] },
  { skill: 'Business intelligence', group: 'Data science & analytics', targets: ['certs'] },
  { skill: 'AI for economics', group: 'Data science & analytics', targets: ['certs'] },
  { skill: 'Data visualisation', group: 'Data science & analytics', targets: ['latentalpha', 'pharmatrix', 'sentinel', 'episense', 'dhakad-trading', 'stockgyan'] },

  { skill: 'TypeScript / Node.js', group: 'Software engineering', targets: ['medivault'] },
  { skill: 'React / Next.js', group: 'Software engineering', targets: ['medivault', 'pharmatrix', 'sentinel', 'stockgyan'] },
  { skill: 'FastAPI / Flask', group: 'Software engineering', targets: ['seva-setu', 'sentinel', 'dhakad-trading'] },
  { skill: 'OAuth & sessions', group: 'Software engineering', targets: ['seva-setu', 'medivault'] },
  { skill: 'Queues & workers', group: 'Software engineering', targets: ['medivault'] },
  { skill: 'WebGL / Three.js', group: 'Software engineering', targets: ['somato3d'] },
  { skill: 'In-browser inference', group: 'Software engineering', targets: ['pharmatrix', 'sentinel'] },

  { skill: 'PostgreSQL & RLS', group: 'Infrastructure & databases', targets: ['seva-setu', 'medivault'] },
  { skill: 'Valkey (Redis)', group: 'Infrastructure & databases', targets: ['medivault'] },
  { skill: 'Docker & Caddy', group: 'Infrastructure & databases', targets: ['seva-setu', 'medivault'] },
  { skill: 'Cloud deployment (GCP)', group: 'Infrastructure & databases', targets: ['seva-setu'] },
  { skill: 'Testing & observability', group: 'Infrastructure & databases', targets: ['medivault'] },
  { skill: 'CI/CD (GitHub Actions)', group: 'Infrastructure & databases', targets: ['latentalpha', 'pharmatrix', 'sentinel'] },

  { skill: 'Research', group: 'Professional', targets: ['latentalpha', 'pharmatrix', 'sentinel', 'papers'] },
  { skill: 'Technical writing', group: 'Professional', targets: ['seva-setu', 'medivault', 'latentalpha', 'pharmatrix', 'sentinel', 'image-captioning'] },
  { skill: 'Editorial leadership', group: 'Professional', targets: ['samiti'] },
  { skill: 'Requirements analysis', group: 'Professional', targets: ['seva-setu', 'medivault'] },
];
