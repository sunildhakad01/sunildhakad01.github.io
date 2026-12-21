/**
 * Who I am, in one place. Facts here are either evidenced in a public repository or stated by me.
 * Anything left `null` is hidden on the site until it is filled in.
 */
export const profile = {
  name: 'Sunil Dhakad',
  role: 'AI/ML Engineer',
  roles: ['AI/ML Engineer', 'Data Scientist', 'Software Engineer'],
  headline: 'I build intelligent systems',
  headlineTail: '— and the evidence that they work.',
  intro:
    'AI/ML engineer working across retrieval and agentic systems, secure data platforms and model evaluation. B.Tech in Artificial Intelligence & Data Science at MITS-DU, Gwalior, and co-founder of MediVault Technologies.',
  location: 'India',
  description:
    'Sunil Dhakad — AI/ML engineer building retrieval-augmented, agentic and data-intensive systems, with the evaluations to show they work.',
  links: {
    github: 'https://github.com/sunildhakad01',
    linkedin: 'https://www.linkedin.com/in/sunil-dhakad-a57381311',
    /** Set to a public professional address to show it. */
    email: 'sunildhak3394@gmail.com' as string | null,
    scholar: 'https://scholar.google.com/citations?user=pIGQTKoAAAAJ' as string | null,
    orcid: 'https://orcid.org/0009-0001-5793-9348' as string | null,
  },
  /** Put the PDF at public/resume.pdf; the link appears only when the file exists. */
  resumePath: '/resume.pdf',
} as const;

export const about = [
  "I work on the part of AI systems that comes after the demo. A retrieval pipeline is only as good as its recall on questions it was not tuned for; an access-control rule is only real if the database enforces it; an assistant is only safe if the server, not the model, decides what it may do.",
  "That shapes how I build. In MediVault the AI service cannot be reached without a short-lived token the API signs, and nothing identifiable leaves for a model provider. In Seva Setu the MCP servers have no route to the database at all, so an assistant can never do more than the web form allows. In both, the evaluations are written to fail — and the most useful number in MediVault's repository is the one that is below its target.",
  "Research taught me to write down the baseline, the threshold and the result before arguing about the result. I bring that to engineering: every number on this site links to the file it comes from.",
  "I want to work on systems where AI meets data people care about — health, public services, energy, finance — and where being wrong has a cost.",
];

export const founder = {
  company: 'MediVault Technologies Pvt. Ltd.',
  role: 'Co-founder & CEO',
  points: [
    {
      title: 'Problem to requirements',
      text: 'Turned "patients carry paper files between clinics" into enforceable requirements: record-level consent, break-glass with review, an audit a patient can read.',
    },
    {
      title: 'Architecture ownership',
      text: 'Took the product from a blockchain prototype (archived) to a PostgreSQL design with row-level security, after an internal audit rated the prototype NO-GO at 18/100.',
    },
    {
      title: 'Honest readiness',
      text: 'Ran a TRL-4 validation campaign with written pass criteria — 12 of 13 items met on synthetic data — and published the one that failed.',
    },
  ],
};
