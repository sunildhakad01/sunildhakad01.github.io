export type Category = 'ai-ml' | 'genai' | 'data' | 'software' | 'health' | 'quant' | 'research';

/** Filter order on the archive. A filter is shown only when at least one project carries it. */
export const CATEGORY_LABELS: Record<Category, string> = {
  'ai-ml': 'AI & ML',
  data: 'Data Science',
  software: 'Software Engineering',
  health: 'Healthcare',
  quant: 'Quantitative Finance',
  research: 'Research',
  genai: 'Generative AI',
};

/**
 * How sure we are of a fact.
 *  verified — checked against a public record (repository, ORCID, DOI).
 *  stated   — stated by Sunil in writing (brief or resume); publishable.
 *  confirm  — Sunil asked for confirmation, or sources disagree. Rendered only in
 *             preview builds (PUBLIC_SHOW_PENDING=1) and never in production.
 */
export type Verify = 'verified' | 'stated' | 'confirm';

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
  /** Homepage card: domain line, 3–5 tags, and at most one verified result. */
  domain: string;
  tags: string[];
  result?: string;
  /** Honest caveat shown on the card, e.g. simulated data. */
  caveat?: string;
  repo: string;
  demo?: string;
  /** rank in the curated default view; lower is first. Projects without a rank are not shown by default. */
  rank?: number;
  /** 'flagship' is a homepage card with a case study (keep to five); the rest sit under “More projects & explorations”. */
  tier: 'flagship' | 'supporting' | 'range';
  caseStudy: boolean;
  diagram?: DiagramLayer[];
}

export interface Publication {
  title: string;
  /** Full author list in printed order; omit when not yet known. */
  authors?: string;
  venue: string;
  /** Omit when not known — never guess. */
  year?: number;
  status: 'published' | 'accepted' | 'under-review' | 'preprint' | 'unknown';
  domain: string;
  /** Only from the paper's own abstract; leave out rather than paraphrase a title. */
  summary?: string;
  doi?: string;
  url?: string;
  code?: string;
  /** Where the record came from, e.g. 'ORCID' or 'Resume'. */
  source: string;
  verify: Verify;
  /** Sunil's position in the author list, e.g. 'First author'. */
  position?: string;
  kind?: 'conference' | 'chapter' | 'journal';
}
