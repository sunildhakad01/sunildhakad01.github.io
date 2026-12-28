---
project: pharmatrix
description: A graph neural network for drug-drug interaction prediction that runs in the browser, with the shortcuts behind high scores on this task measured and published.
overview: PharMatrix predicts whether two drugs interact by link prediction over a biomedical knowledge graph, and runs the trained model on the visitor's own device. It reaches 0.9621 AUROC against 0.9343 for the best classical baseline. It also shows that drug degree alone scores 0.9229 under the usual sampling, and that the model fails on drugs it has not seen.
role: Solo project.
collaboration: Built with Claude Code as a pair programmer; 29 of the 31 commits credit it as co-author.
updated: 2026-12-28
---

## Problem and motivation

Interaction catalogues are incomplete, and nobody can test every pair of drugs a patient might take. Ranking the unlisted pairs is a reasonable use of machine learning, and published models report very high accuracy on it.

The question here was where that accuracy comes from.

## Data

| Source | Role | What is used |
|---|---|---|
| Hetionet v1.0 | Knowledge graph | 47,031 nodes; 1,162,248 of 2,250,197 edges (51.7%), the part that may be redistributed |
| DrugCentral | Interaction labels | Class-level rules expanded to 16,864 pairs over 833 drugs |

Hetionet is often described as open. Its elements carry different licences, so they were read one by one and the rest was left out.

## Method

- **Encoder:** a relational graph convolutional network with basis decomposition, written directly in PyTorch.
- **Decoder:** symmetric, so the order of the two drugs cannot change the score.
- **Baselines first:** degree only, molecular similarity, logistic regression, random forest, gradient boosting and a small MLP, on the same splits and seeds.
- **Two splits:** random pairs, and drug-disjoint, where the test drugs were never seen in training.
- **Two samplers:** uniform negatives, and degree-aware negatives that remove most of the popularity shortcut.

## Results

Held-out AUROC, mean of three seeds:

| Split | Negatives | R-GCN | Best baseline |
|---|---|---|---|
| Random pair | Degree-aware | **0.9621** | 0.9343 |
| Random pair | Uniform | 0.9767 | 0.9659 |
| Drug-disjoint | Degree-aware | 0.5767 | 0.5492 |
| Drug-disjoint | Uniform | 0.7035 | **0.7636** |

The model that ships in the browser is smaller: 55,105 parameters and a test AUROC of 0.9512.

## What the headline number hides

- **Popularity.** Knowing only how many interactions a drug already has scores 0.9229 under uniform sampling. That is why the headline uses degree-aware negatives.
- **New drugs.** On the drug-disjoint split the model does not learn: validation AUROC peaks within one or two epochs and then falls below chance. The obvious explanation, that the embedding table memorises known drugs, was tested and refuted. The cause is recorded as unknown.
- **Base rate.** Test sets hold 50% positives, while 4.87% of possible pairs carry a label. A score of 0.90 therefore means about one in three, and the interface says so on every prediction.
- **Explanations.** The shared genes and pathways shown beside a score were audited against the model. The correlation is 0.076, so they are labelled as biology to check, not as the reason for the score.

## Engineering

The trained decoder runs under ONNX Runtime Web on a static site, with no server. Python and browser outputs agree to 1.9e-06, and the export stops if they do not. Exports are byte-identical from a seed, which meant fixing unseeded initialisation and an operation that depends on thread order. The technical report is generated from the results files, and continuous integration fails if the two differ.

## Limits

- Labels are class-level rules, 40.5% confirmed by curated pairs. That bounds every number above.
- Negatives are pairs nobody has recorded, not pairs proven safe.
- It is a research platform, not a clinical tool, and nothing in it should influence anyone's medication.
