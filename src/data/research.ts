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
// Source: ORCID 0009-0001-5793-9348 (works list, retrieved 21 Dec 2026). Authors in printed order.
export const publications: Publication[] = [
  {
    title: 'AI-Based Fault Detection and Feature Selection for Reliable Operation of PV-Based Industrial Microgrids',
    authors: 'Rishabh Rangawat, Aftab Ahmed Ansari, Sunil Dhakad, Nirav Tolia',
    venue: '2026 IEEE 6th International Conference on Sustainable Energy and Future Electric Transportation (SEFET)',
    year: 2026,
    status: 'published',
    domain: 'Machine learning · Power systems',
    doi: '10.1109/SEFET69291.2026.11687182',
    source: 'ORCID',
    verify: 'verified',
    position: 'Co-author',
    kind: 'conference',
  },
  {
    title: 'Resilient IoT V2G Architecture with Degradation-Aware Scheduling and Intermittent Connectivity Support',
    authors: 'Aftab Ahmed Ansari, Rishabh Rangawat, Sunil Dhakad',
    venue: '2026 IEEE 2nd International Conference on Renewable Energy and Sustainable E-Mobility (RESEM)',
    year: 2026,
    status: 'published',
    domain: 'IoT · Vehicle-to-grid · Energy systems',
    doi: '10.1109/RESEM70152.2026.11721690',
    source: 'ORCID',
    verify: 'verified',
    position: 'Co-author',
    kind: 'conference',
  },
  // From Sunil's brief (citing his resume). Not in ORCID or any public index reachable here:
  // hidden in production until status, authors and link are confirmed.
  {
    title: 'Consent-Gated Retrieval for Clinical RAG: Version-Aware Authorization and Revocation on Permissioned Blockchain',
    authors: 'Sunil Dhakad, et al. (author list to confirm)',
    venue: 'ICADCML 2027',
    year: 2027,
    status: 'accepted',
    domain: 'Retrieval-augmented generation · Access control · Healthcare',
    source: 'Resume (per brief)',
    verify: 'confirm',
    kind: 'conference',
  },
  {
    title: 'MediVault: A Cyber-Resilient Blockchain and AI Framework for Secure Healthcare IoT and Digital Twin Ecosystems',
    authors: 'Sunil Dhakad, et al. (author list to confirm)',
    venue: 'Book chapter, CRC Press / Taylor & Francis (book title to confirm)',
    status: 'unknown',
    domain: 'Healthcare IoT · Security · AI',
    source: 'Resume (per brief)',
    verify: 'confirm',
    position: 'First author',
    kind: 'chapter',
  },
];

/** Areas I work in. Shown with or without publications; nothing here claims a result. */
export const researchAreas = [
  {
    title: 'Fault detection in industrial microgrids',
    text: 'Machine-learning fault detection for PV-based industrial microgrids, and selecting the features that carry the signal (IEEE SEFET 2026).',
  },
  {
    title: 'Vehicle-to-grid optimisation',
    text: 'An IoT vehicle-to-grid architecture whose scheduling accounts for battery degradation and keeps working through intermittent connectivity (IEEE RESEM 2026).',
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
