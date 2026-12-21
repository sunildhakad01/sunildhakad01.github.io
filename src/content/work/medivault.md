---
project: medivault
description: How MediVault went from a blockchain prototype rated NO-GO to a lab-validated health-records platform with consent enforced in the database and an AI assistant behind signed tokens.
overview: MediVault gives each patient one record across clinics, lets them grant and revoke access record by record, and gives clinicians an AI assistant that only sees what consent allows. I rebuilt it from a prototype an internal audit rated NO-GO (18/100) into a platform that met 12 of 13 TRL-4 validation items on synthetic data — and I publish the item it failed.
role: Co-founder and lead engineer. Architecture, implementation, validation design. All 200 commits in the public repository are mine.
collaboration: I use AI coding agents under written rules (AGENTS.md in the repository); the phase gates, pass criteria and decision log are mine.
updated: 2026-12-21
---

## Problem and motivation

In India a patient's history lives on paper prescriptions, lab reports and hospital files that rarely travel with them. A doctor in a small clinic prescribes with part of the picture: tests get repeated and drug interactions get missed. The obvious fix — put records in one place — creates a worse problem if access is not controlled by the patient and provable after the fact.

So the requirements were never "store records". They were:

- a patient can grant, limit and revoke access **per record**, and see every access;
- a clinician sees nothing without consent, except through an audited break-glass;
- an AI assistant can help at the point of care **without** widening who sees what.

## Starting point: a prototype that would not pass review

The first public version (May 2026) ran on Hyperledger Fabric with documents on IPFS. An internal audit rated it **NO-GO, 18/100**. The findings that mattered:

- clinical documents were uploaded to **public IPFS** (finding B-25) — the opposite of patient control;
- an admin route trusted a request header as the actor (a backdoor), and one-time passwords were written to logs;
- the UI claimed things the system could not show ("military-grade", "unbreachable", "thousands of users").

I stopped uploads first, then rebuilt in gated phases. Every gate has written exit criteria and a report in `docs/validation/reports/`.

## Technical decisions

| Decision | Instead of | Why |
|---|---|---|
| PostgreSQL row-level security on every request, tenant resolved from the database | Checks in each handler | A forgotten check becomes a denied query, not a leak |
| Hash-chained, sealed access audit in PostgreSQL | A blockchain ledger | Tamper-evidence without running a consortium network; a dedicated `mv_audit_sealer` role can only write the hash columns |
| Fabric data exported, counted, then dropped — the migration refuses to run if counts differ | Deleting legacy data | Export-before-delete is enforced by the database, not by memory |
| Files chunked into PostgreSQL with AES-256-GCM per-file keys | Public IPFS / external object store | One store to back up and restore, with virus scan and metadata stripping on upload |
| AI service only accepts a 60-second Ed25519 token the API signs over the body | AI service with its own auth | Consent and patient scope are decided once, by the API, and cannot be forged by the caller |
| Safety filter judges model output but never rewrites it | Post-editing model answers | A rewritten clinical answer is an unreviewed clinical answer |
| One transaction per request; side effects through an outbox | Fire-and-forget calls | The audit row commits with the data or not at all |

## Data and methodology (AI-Vaidya)

AI-Vaidya answers three kinds of question: a summary of the record the clinician may see, drug-clash checks against current medicines and allergies, and plain-language explanations for patients.

- **Retrieval:** dense similarity and BM25-style sparse ranking fused with reciprocal rank fusion, a reranker, RAPTOR summaries and a knowledge graph, over an 860-chunk clinical knowledge base. Retrieval runs in a worker thread.
- **Structured questions:** text-to-SQL over aggregate tables only, behind a parser-based guard; a dedicated read-only role.
- **Before any model provider:** red-flag rules run first; text is de-identified; a deadline and daily cost caps apply. Every request writes an `ai_audit` row, refusals included.

## Evaluation

| What | Result | Target | Source |
|---|---|---|---|
| End-to-end journeys (V1) | 68 passed | all pass | `TRL4_EVIDENCE.md` |
| OPD surge load test (V7) | 1,050 virtual users held for 20 minutes | written thresholds | `TRL4_EVIDENCE.md` |
| Restore drill (V9) | Recovered in 576 s | RTO budget | `TRL4_EVIDENCE.md` |
| 4-hour soak at 315 VUs | 0 errors in 1.66 M requests; p95 39 ms read / 68 ms write | memory drift ≤ ×1.25 | **failed** at ×1.41 on one worker |
| Retrieval recall@5, golden set | 87.8 % → **65.3 %** after corpus clean-up | ≥ 75 % | `phase11-gate.md` |
| Emergency detection, held-out wording | **45.5 %** (100 % on development set) | ≥ 95 % | `STATUS.md` |
| Secrets scan, full history (V3) | **failing** — two early commits | clean | `TRL4_EVIDENCE.md` |

Three of those rows are failures, and they are the most useful rows in the table. The recall drop has a known cause: the embedder was fine-tuned on the old, fragment-laden text, so it must be retrained after a clinician reviews the training pairs. The soak failure is most likely worker warm-up rather than a leak, but the check was written before the run and is not redefined after it.

## What doesn't work yet

- Emergency detection on unseen wording is far below target and needs clinical review of the rules.
- Retrieval recall is below its floor until the embedder is retrained.
- Names typed without a title are not caught by de-identification (no NER yet).
- Interaction screening covers only curated pairs until licensed drug data is loaded.
- Hindi patient text is a draft awaiting a human translator.
- The project is **not production-ready and not certified**; ABDM, FHIR and an independent penetration test are deferred.

## Next

Retrain the embedder after clinical review; measure the model escalation layer; load ICD-10 / SNOMED CT; run the CI workflows on GitHub; complete the history purge after credential rotation.
