/**
 * Who I am, in one place. Facts here are either evidenced in a public repository or stated by me.
 * Anything left `null` is hidden on the site until it is filled in.
 */
export const profile = {
  name: 'Sunil Dhakad',
  initials: 'SD',
  role: 'AI/ML Engineer',
  roles: ['AI/ML Engineer', 'Data Scientist', 'Software Engineer'],
  /** Secondary dimensions, in the order they appear in the identity section. */
  dimensions: ['Applied AI researcher', 'Technical & creative writer', 'Editorial lead', 'Strategic planner', 'Market analyst'],
  headline: 'Curiosity has many disciplines.',
  headlineTail: 'Mine meet in intelligence.',
  intro:
    'I build AI and data systems — retrieval, agents, deep learning — and measure whether they work. Around that sit research, writing and editing in Hindi and English, and a long interest in how markets behave.',
  now: 'B.Tech, Artificial Intelligence & Data Science · MITS-DU, Gwalior',
  honours: ['Reliance Foundation Scholar', 'Aspire Leaders Program Alumnus'],
  location: 'Gwalior, Madhya Pradesh, India',
  description:
    'Sunil Dhakad — AI/ML engineer, data scientist and software engineer. Retrieval and agentic systems, deep learning, applied research, writing and quantitative interests.',
  links: {
    github: 'https://github.com/sunildhakad01',
    linkedin: 'https://www.linkedin.com/in/sunil-dhakad',
    email: 'sunildhak3394@gmail.com' as string | null,
    scholar: 'https://scholar.google.com/citations?user=pIGQTKoAAAAJ' as string | null,
    orcid: 'https://orcid.org/0009-0001-5793-9348' as string | null,
  },
  /** Put the PDF at public/resume.pdf; the link appears only when the file exists. */
  resumePath: '/resume.pdf',
} as const;

/**
 * First person, facts only. Nothing here may claim more than the rest of the site shows.
 * Paragraphs are short on purpose; each covers one side of the same habit.
 */
export const about = [
  "I finished school at Kautilya Education Academy in Shajapur before coming to Gwalior for a B.Tech in Artificial Intelligence & Data Science at MITS-DU, on a Reliance Foundation scholarship.",
  "Most of my time goes into building AI systems — retrieval-augmented assistants, agents that use tools through MCP, deep-learning models — and into the less glamorous part: deciding in advance what would count as working, then measuring it on data the system was not tuned on.",
  "My research runs on the same habit. I have co-authored two IEEE conference papers on energy systems — fault detection in microgrids and vehicle-to-grid scheduling — and have a conference paper and a book chapter on secure, consent-aware healthcare AI accepted for publication.",
  "Writing is the other half of the work. I edit and plan content for the university’s Hindi literary society, and I try to write case studies the way I would want to read them: the number, the threshold, and the file it came from.",
  "I also follow the Indian markets closely, and lead editorial and research work for the university’s Finance Club. The tools I have built there are mostly about not fooling myself — out-of-sample tests, costs included, and an answer of “no trade” when the evidence is thin.",
];
