import type { Publication } from './types';

/**
 * Publications are listed only with a verifiable title, venue, year and status.
 * Keep status honest: 'accepted' is not 'published'. Add entries like:
 *
 * {
 *   title: '…',
 *   authors: 'S. Dhakad, …',
 *   venue: '…',
 *   year: 2026,
 *   status: 'accepted',
 *   domain: 'Machine learning · Power systems',
 *   summary: 'One or two sentences: method and finding.',
 *   doi: '10.xxxx/…',
 *   code: 'https://github.com/sunildhakad01/…',
 * },
 */
export const publications: Publication[] = [];

/** Areas I work in. Shown with or without publications; nothing here claims a result. */
export const researchAreas = [
  {
    title: 'Fault detection in industrial microgrids',
    text: 'Classifying faults from electrical measurements with comparative and ensemble models, with attention to which features carry the signal.',
  },
  {
    title: 'Vehicle-to-grid optimisation',
    text: 'Edge–fog–cloud coordination of EV charging and discharging that accounts for battery state of health.',
  },
  {
    title: 'Healthcare data governance',
    text: 'Consent that is enforced at the record level, audit that can be verified, and AI that only sees what a clinician may see.',
  },
];

/** Research practice that is already public, with evidence. */
export const practice = [
  {
    title: 'Golden-set retrieval evaluation',
    text: 'AI-Vaidya’s retrieval is scored on a golden set. After a corpus clean-up recall@5 fell from 87.8 % to 65.3 %, under its 75 % floor; the cause (an embedder fine-tuned on the old text) is recorded, not hidden.',
    href: 'https://github.com/sunildhakad01/MediVault-AI-Integrated-health/blob/main/docs/validation/reports/phase11-gate.md',
  },
  {
    title: 'Held-out safety measurement',
    text: 'Emergency detection reached 100 % on its development set and 45.5 % on unseen wording — reported as a failure against a 0.95 target, pending clinical review.',
    href: 'https://github.com/sunildhakad01/MediVault-AI-Integrated-health/blob/main/docs/STATUS.md',
  },
  {
    title: 'Pre-registered pass criteria',
    text: 'The TRL-4 campaign wrote its thresholds before the runs; a 4-hour soak with zero errors in 1.66 M requests still failed on a memory-drift check, and the check was not redefined afterwards.',
    href: 'https://github.com/sunildhakad01/MediVault-AI-Integrated-health/blob/main/docs/STATUS.md',
  },
];
