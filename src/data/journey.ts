/**
 * `when` is only filled in where a date is known (from git history or a document).
 * Hackathons and awards: add with name, result and year once confirmed.
 */
export const journey: { when?: string; title: string; text: string }[] = [
  { when: 'Nov 2026', title: 'MediVault TRL-4 lab validation', text: '12 of 13 validation items met on synthetic data; the open item is published with its cause.' },
  { when: 'Oct 2026', title: 'Seva Setu, agent-ready', text: 'Two MCP servers on a pension portal; 31 / 31 persona scenarios passing on the live deployment.' },
  { when: 'Jul 2026', title: 'Two IEEE conference papers', text: 'Microgrid fault detection (IEEE SEFET 2026) and degradation-aware V2G scheduling (IEEE RESEM 2026), as co-author.' },
  { when: 'May 2026', title: 'MediVault, first public version', text: 'Built on Hyperledger Fabric; later replaced, after an internal audit, by a PostgreSQL platform with row-level security.' },
  { title: 'Co-founder & CEO, MediVault Technologies Pvt. Ltd.', text: 'Health-tech company building patient-controlled records for Indian clinics.' },
  { title: 'Reliance Foundation Scholar', text: 'Undergraduate scholarship.' },
  { title: 'Aspire Leaders Program', text: 'Participant.' },
  { title: 'B.Tech, Artificial Intelligence & Data Science', text: 'MITS-DU, Gwalior.' },
];
