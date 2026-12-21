export type Category = 'ai-ml' | 'genai' | 'data' | 'software' | 'research';

export const CATEGORY_LABELS: Record<Category, string> = {
  'ai-ml': 'AI & ML',
  genai: 'Generative AI',
  data: 'Data Science',
  software: 'Software Engineering',
  research: 'Research',
};

/** A number shown on the site. `source` must point at the file the number comes from. */
export interface Evidence {
  value: string;
  label: string;
  source: { text: string; href: string };
  /** true when the source is a claim in a README rather than a committed result file */
  reported?: boolean;
}

export interface DiagramLayer {
  id: string;
  name: string;
  summary: string;
  nodes: { label: string; detail: string }[];
}

export interface Project {
  id: string;
  title: string;
  kicker: string;
  oneLiner: string;
  problem: string;
  built: string;
  why: string;
  complexity: string[];
  stack: string[];
  categories: Category[];
  evidence: Evidence[];
  status: string;
  repo: string;
  /** rank in the curated default view; lower is first. Projects without a rank are not shown by default. */
  rank?: number;
  tier: 'flagship' | 'supporting' | 'range';
  caseStudy: boolean;
  diagram?: DiagramLayer[];
}

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: number;
  status: 'published' | 'accepted' | 'under-review' | 'preprint';
  domain: string;
  /** Only from the paper's own abstract; leave out rather than paraphrase a title. */
  summary?: string;
  doi?: string;
  url?: string;
  code?: string;
}
