import type { Verify } from './types';

/**
 * Source of truth for everything on the site that is not a project or a publication.
 * Every entry carries `verify` (see types.ts) and `source`. Fields listed in `pending`
 * are hidden in production until confirmed. The full inventory, with discrepancies,
 * is in docs/CONTENT-INVENTORY.md.
 */
interface Base {
  verify: Verify;
  source: string;
  pending?: string[];
}

/* ------------------------------------------------------------------ education */
export interface Education extends Base {
  stage: string;
  title: string;
  org: string;
  place: string;
  when?: string;
  board?: string;
  score?: string;
  detail?: string;
}

export const education: Education[] = [
  {
    stage: 'Class X',
    title: 'Secondary education',
    org: 'Kautilya Education Academy',
    place: 'Shajapur',
    board: 'CBSE',
    score: '95%',
    verify: 'stated',
    source: 'Brief (from resume)',
    pending: ['when'],
  },
  {
    stage: 'Class XII',
    title: 'Senior secondary education',
    org: 'Kautilya Education Academy',
    place: 'Shajapur',
    board: 'CBSE',
    score: '91.33%',
    when: '2023',
    verify: 'stated',
    source: 'Brief (from resume)',
    pending: ['stream'],
  },
  {
    stage: 'B.Tech',
    title: 'Artificial Intelligence & Data Science',
    org: 'Madhav Institute of Technology & Science (Deemed University)',
    place: 'Gwalior',
    when: '2023 – 2027',
    score: 'CGPA 7.8 / 10',
    verify: 'stated',
    source: 'Brief (from resume)',
    pending: ['score', 'coursework'],
  },
];

/** Shown only once confirmed against the transcript. */
export const coursework = [
  'Machine Learning', 'Deep Learning', 'Natural Language Processing', 'Data Mining',
  'Probability & Statistics', 'Database Management', 'Digital Image Processing',
  'Business Analytics', 'Artificial Intelligence', 'Optimisation',
];

/* ------------------------------------------------------------------ recognition */
export interface Recognition extends Base {
  title: string;
  org?: string;
  when?: string;
  text: string;
  weight: 'major' | 'minor';
  href?: string;
}

export const recognition: Recognition[] = [
  {
    title: 'Reliance Foundation Undergraduate Scholarship',
    org: 'Reliance Foundation',
    when: '2023 – 2027',
    text: 'Undergraduate scholarship held for the full B.Tech.',
    weight: 'major',
    verify: 'stated',
    source: 'Brief; earlier site',
  },
  {
    title: 'Aspire Leaders Program',
    org: 'Aspire Institute',
    when: '2025',
    text: 'Completed the programme; certificate of completion.',
    weight: 'major',
    verify: 'stated',
    source: 'Brief',
    pending: ['designation'],
  },
  {
    title: 'AIFEST, Chandigarh University',
    when: undefined,
    text: 'MediVault placed among the top 30 of more than 500 teams.',
    weight: 'minor',
    verify: 'stated',
    source: 'Brief (from resumes)',
    pending: ['when'],
  },
  {
    title: 'WitchHunt AI Hackathon',
    text: 'Finalist (event details and any ranking to confirm).',
    weight: 'minor',
    verify: 'confirm',
    source: 'Brief',
  },
];

/* ------------------------------------------------------------------ certifications */
export interface Certification extends Base {
  title: string;
  issuer: string;
  via: string;
  length: string;
  when?: string;
  result?: string;
  learned?: string[];
  href?: string;
}

export const certifications: Certification[] = [
  {
    title: 'Business Intelligence & Analytics',
    issuer: 'IIT Madras',
    via: 'NPTEL',
    length: '12 weeks',
    when: 'Jan – Apr 2026',
    result: 'Elite + Silver · 82%',
    verify: 'stated',
    source: 'Brief (from resume)',
  },
  {
    title: 'Business Analytics & Data Mining Modeling using R (Part II)',
    issuer: 'IIT Roorkee',
    via: 'NPTEL',
    length: '4 weeks',
    when: 'Jul – Aug 2025',
    result: 'Elite · 73%',
    verify: 'stated',
    source: 'Brief (from resume)',
    pending: ['when'],
  },
  {
    title: 'Aspire Leaders Program — certificate of completion',
    issuer: 'Aspire Institute',
    via: 'Aspire Leaders Program',
    length: 'Programme',
    when: '2025',
    verify: 'stated',
    source: 'Brief',
  },
];

/* ------------------------------------------------------------------ experience */
export interface Experience extends Base {
  role: string;
  org: string;
  when?: string;
  text: string;
  skills?: string[];
}

export const experience: Experience[] = [
  {
    role: 'Co-founder & CEO',
    org: 'MediVault Technologies Pvt. Ltd.',
    text: 'Lead the product and its engineering: requirements, architecture and the validation campaign behind the MediVault platform.',
    skills: ['Product engineering', 'System architecture', 'Requirements analysis', 'Team leadership'],
    verify: 'stated',
    source: 'Earlier site; brief',
    pending: ['when'],
  },
  {
    role: 'Data Analytics Intern',
    org: 'iStudio',
    text: 'Details to add from the resume.',
    verify: 'confirm',
    source: 'Brief ("to verify")',
  },
  {
    role: 'Research / technical intern',
    org: 'NIT Calicut',
    text: 'Details to add from the resume.',
    verify: 'confirm',
    source: 'Brief ("to verify")',
  },
];

/* ------------------------------------------------------------------ leadership */
export interface Leadership extends Base {
  role: string;
  org: string;
  orgNative?: string;
  when?: string;
  text: string;
  did: string[];
  events?: string[];
}

export const leadership: Leadership[] = [
  {
    role: 'Head of Content & Editing',
    org: 'Hindi Samiti, MITS-DU',
    orgNative: 'हिन्दी समिति',
    text: 'Editorial lead for the university’s Hindi literary society.',
    did: ['Editorial direction and content strategy', 'Writing, reviewing and editing the society’s material', 'Leading the content team to deadlines', 'Event communication across teams'],
    events: ['Tulsi Mahotsav', 'Sham-e-Ulfat', 'MITS Chaupal'],
    verify: 'stated',
    source: 'Brief',
    pending: ['when', 'events'],
  },
  {
    role: 'Content & editing (designation to confirm)',
    org: 'Finance Club, MITS-DU',
    text: 'Content for the club’s financial-literacy work.',
    did: ['Financial-literacy content', 'Workshop and event planning', 'Market-analysis discussions'],
    events: ['StockGro virtual trading initiative and expert sessions'],
    verify: 'confirm',
    source: 'Brief',
  },
  {
    role: 'Participant',
    org: 'Yuva Sangam',
    text: 'Details to confirm.',
    did: [],
    verify: 'confirm',
    source: 'Brief ("verify")',
  },
  {
    role: 'Participant',
    org: 'Youth Parliament',
    text: 'Details to confirm.',
    did: [],
    verify: 'confirm',
    source: 'Brief ("verify")',
  },
  {
    role: 'Participant',
    org: 'Viksit Bharat Young Leaders Dialogue',
    text: 'Details to confirm.',
    did: [],
    verify: 'confirm',
    source: 'Brief ("verify")',
  },
  {
    role: 'Head Boy',
    org: 'Kautilya Education Academy, Shajapur',
    text: 'School leadership (years to confirm).',
    did: [],
    verify: 'confirm',
    source: 'Brief ("verify")',
  },
];

/* ------------------------------------------------------------------ writing */
export const writing = {
  /** Genuine samples only. Empty until Sunil supplies them; the archive is not shown while empty. */
  samples: [] as { title: string; lang: 'en' | 'hi'; kind: string; href?: string; when?: string }[],
  crafts: [
    { title: 'Technical writing', text: 'Case studies, evaluation reports and READMEs that state the threshold before the result.', evidence: '/work/seva-setu/' },
    { title: 'Research writing', text: 'Co-authored two IEEE conference papers on energy systems.', evidence: '/research/' },
    { title: 'Editorial work in Hindi', text: 'Editing and content direction for the university’s Hindi literary society.', evidence: '/journey/#leadership' },
    { title: 'Explaining complex ideas', text: 'Plain-language explanations are a design requirement in my AI work, not an afterthought.', evidence: '/work/medivault/' },
  ],
};

/* ------------------------------------------------------------------ planning */
export const process = [
  { step: 'Observe', text: 'Start from what people actually do.' },
  { step: 'Analyse', text: 'Name the constraint that matters.' },
  { step: 'Plan', text: 'Write the pass criteria first.' },
  { step: 'Build', text: 'Make the safe path the only path.' },
  { step: 'Evaluate', text: 'Measure on data it was not tuned on.' },
  { step: 'Refine', text: 'Publish what failed, then fix it.' },
];

/** Real examples only. Each one names what was planned and what came out of it. */
export const executionExamples = [
  {
    title: 'Seva Setu',
    plan: 'Defined “an assistant may do no more than the web form” as a requirement, then designed the servers so it could not be violated.',
    outcome: '31 / 31 scripted scenarios and a field-by-field parity check on the live deployment.',
    href: '/work/seva-setu/',
    verify: 'verified' as Verify,
  },
  {
    title: 'MediVault architecture',
    plan: 'Ran an internal audit of the first prototype, accepted its NO-GO verdict and re-planned the data layer around PostgreSQL row-level security.',
    outcome: 'A validation campaign with thresholds written before the runs — 12 of 13 met, the miss published.',
    href: '/work/medivault/',
    verify: 'verified' as Verify,
  },
  {
    title: 'Hindi Samiti events',
    plan: 'Content planning, review cycles and deadlines for the society’s events.',
    outcome: 'Event details to confirm.',
    href: '/journey/#leadership',
    verify: 'confirm' as Verify,
  },
];

/* ------------------------------------------------------------------ markets */
export const markets = {
  interests: ['Indian equity markets', 'Technical analysis', 'Options analytics', 'Risk management', 'Strategy backtesting', 'Statistical modelling', 'Market psychology'],
  principles: [
    { title: 'Out-of-sample or it didn’t happen', text: 'Dhakad Pro Trading reports only walk-forward, out-of-sample statistics, after slippage, brokerage and STT.' },
    { title: 'Abstain when unsure', text: 'A signal needs at least 60% of the modules that could vote to agree; otherwise the answer is NO_TRADE.' },
    { title: 'Label the prototype', text: 'StockGyan’s forecasts are simulated in the current code, and the site says so.' },
  ],
};

/* ------------------------------------------------------------------ about */
export const languages = ['Hindi', 'English'];
