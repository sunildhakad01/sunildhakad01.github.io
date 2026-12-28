---
project: sentinel
description: A fraud detection system that keeps learning under concept drift, benchmarked against seven alternatives in seven scenarios, with an ablation that shows which parts earn their place.
overview: SentiNel combines a batch-trained XGBoost champion with online learners, drift detection on delayed labels and a gate every retrained model must pass. After a sudden change in fraud tactics it reaches a PR-AUC of 0.434, where a frozen model falls to 0.093. Payments and costs are simulated, and under recurring drift it costs more than doing nothing.
role: Solo project.
collaboration: Built with Claude Code, which authored the 22 commits in the repository. Protocol, limitations and negative results are documented in docs/.
updated: 2026-12-28
---

## Problem and motivation

Fraudsters change tactics, and a model trained on old fraud quietly stops working. The labels that would show it arrive hours or days later. The question: can online learning and controlled retraining reduce the damage?

The answer is partly yes.

## Method

- **Order is strict.** Every payment is scored before anything can see its label. Labels arrive six hours later on average.
- **Three models, one score.** An XGBoost champion, an Adaptive Random Forest and an online logistic regression are blended by recent performance, then calibrated.
- **Two steps to call it drift.** A detector's alarm becomes an event only after a separate statistical test.
- **A contest to replace the champion.** A new model must beat it on held-out labels in both ranking and simulated cost. After sudden drift, 10.8 challengers were trained per run on average and 2.4 promoted.

The benchmark covers eight systems, seven scenarios and five seeds that were not used in development: 280 runs of 40,000 simulated payments, reproducible in about 12 minutes on four cores.

## Results

PR-AUC after the change and simulated cost, mean of five seeds:

| Scenario | Frozen XGBoost | Online logistic regression | SentiNel |
|---|---|---|---|
| Sudden | 0.093 · $15,370 | 0.421 · $16,161 | **0.434 · $12,434** |
| Gradual | 0.229 · $14,214 | 0.435 · $16,230 | **0.444 · $12,367** |
| Incremental | 0.127 · $19,057 | **0.446** · $17,576 | 0.413 · **$14,825** |
| Recurring | 0.244 · **$13,889** | 0.401 · $18,191 | **0.402** · $14,798 |

Differences between SentiNel and online logistic regression are mostly within one standard deviation.

## What the ablation showed

- **Online learning does most of the work.** Without it, PR-AUC after drift falls by about a third.
- **Drift detection did not improve accuracy.** Retraining on a schedule did as well. Detection explains what happened; it does not make the numbers better.
- **Adapting can cost money.** With recurring drift, SentiNel cost 7% more than the frozen model, because the old pattern came back.
- **Late labels hurt.** At a two-day delay, plain online logistic regression was ahead.

## Engineering

One Python package runs unchanged in the visitor's browser through Pyodide, in a FastAPI service and in GitHub Actions. The public demo therefore runs the evaluated code, not an imitation, and needs no server. Continuous integration runs the API tests on PostgreSQL, end-to-end tests in a real browser with accessibility checks, and fails if the published tables differ from the results file.

## Limits

- Drift results come from simulated payments, whose assumptions make detection easier than in reality. All amounts are simulated estimates.
- A real, anonymised card dataset was used to check the models. It covers two days and says nothing about adaptation.
- The hosted API is optional and not deployed yet.
- It is a research prototype and must not decide about real people or money.
