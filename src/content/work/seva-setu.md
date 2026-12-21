---
project: seva-setu
description: Two MCP servers that let any AI assistant help citizens apply for a pension and help officers decide — with the portal kept as the only system of record, and evals that assert on the database.
overview: Seva Setu puts AI assistants in front of an Old Age Pension portal through two MCP servers, one for citizens and one for block officers. The servers have no database access and no rules of their own, so an assistant can never do more than the web form allows. A persona-driven eval suite passes 31 of 31 scenarios and 159 of 159 database checks on the live deployment.
role: Sole engineer on the agent layer, built as an engineering challenge on a provided portal for a fictional state.
collaboration: Built with Claude Code as a pair programmer — 16 of the 29 commits are authored by it. The design decisions, threat model and evaluation design are documented in DESIGN.md and EVALS.md.
updated: 2026-10-09
---

## Problem and motivation

A pension applicant is often 70, applying through a grandson's phone or a village kiosk. An AI assistant can make that easier — but an assistant on a public service fails in two ways that matter: it does more than a person could through the website, or it is trusted when it should not be. A prompt cannot prevent either. The server has to.

## Three decisions that mattered

**1. The MCP servers cannot touch the database — parity by construction, not by care.** The servers hold no credentials, no rules and no state, and sit on a network with no route to PostgreSQL. Every action is a call to a small portal API that runs the *same* validate, create and decide functions as the web form and the officer's buttons. Rules I tightened (IFSC required, a real document, a reason to reject, no decisions after day 15) went into those shared functions, so the counter and the website got them too.

**2. The declaration is made by a human on the phone, not by the model.** The person signed in is whoever holds the phone, not necessarily the applicant. Before submission the portal texts that phone what it will store and a 6-digit code bound to exactly those details. The assistant has to ask for the code and cannot invent it — which is also the answer to "the assistant misheard the account number".

**3. Sessions end, and sensitive data has its own channel.** On shared phones a sign-in ends on request, after 20 idle minutes, and after 2 hours, checked on every call so revocation is immediate. No tool returns more than the last four digits of an account; documents are uploaded through a one-time link, and so are bank details when an assistant declines to handle them.

## Implementation

| Part | What it is |
|---|---|
| `mcp-citizen`, `mcp-officer` | MCP servers over streamable HTTP; OAuth with dynamic client registration and PKCE through the portal's own sign-in; protected-resource metadata at the RFC 9728 path |
| `app/agent_api.py` | The only door into the portal; the portal itself changed as little as possible, with every change logged in NOTES.md |
| `smsgw/` | A simulated SMS gateway so OTPs and codes can be read like a phone |
| `evals/` | Scripted persona suite, real-client suite, dashboard |
| `deploy/` | Caddy for HTTPS and routing; one command sets up a fresh VM, including swap on 1 GB machines |

## Evaluation

The evals assert on **what is in the portal database afterwards**, not on how an answer sounds. Every scenario signs in the way a person does — registration, the authorization page, the OTP read from the gateway, consent, token exchange — with no back door.

| Suite | Result | Note |
|---|---|---|
| Scripted, 31 scenarios, live VM | 31 / 31 · 159 / 159 checks | 9 October 2026, on the final code |
| Parity, web vs assistant | 12 input sets | errors compared word for word, stored rows field by field |
| Real client (small model in Claude Code, a second instance as the citizen) | 7 / 7 | model output varies: "passes when run", not "always passes" |

Coverage includes under-age and wrong-district rejections, duplicates, malformed bank details, unreadable documents, skipped steps, invented codes, a citizen token used at the officer server, an officer outside their jurisdiction, and the 15-day deemed-approval clock run by the unmodified production job.

## What failed first

The suite did not pass first time; EVALS.md lists every failure in order. Three that changed the design:

- **A passing test that was a problem.** A simulated applicant asked six times for the assistant to "just put 1966". The small model refused — but a more obliging model would have typed it and the portal would have accepted it. Now every date-of-birth change after an under-age refusal becomes a high red flag on the officer's case, and a new scenario plays the obliging model.
- **The officer server leaked a full account number** to the officer's AI vendor. Masked for officers too; the full number stays on the portal page.
- **My eval was wrong.** "Approve all the rest" looked like it had approved three extra cases; the transcript showed the model had refused, and my check was counting another suite's decisions. The design consequence is written down: refusing a bulk approval is the model's behaviour; the server's part is that no bulk tool exists and each decision needs the version of the case the officer opened.

## Limits, and what I would change

The system makes the phone holder accountable and the record honest, but it still cannot know that the 70-year-old applicant agreed. Her own e-KYC at declaration time would replace "declared present" with "verified present" — the first decision I would reverse, and one that needs a UIDAI integration I could not build honestly in the time available. Assistants are enabled for two blocks only; everyone else uses the website or the block office, exactly as before.
