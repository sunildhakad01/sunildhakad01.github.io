---
project: image-captioning
description: A DenseNet201 + BiLSTM image captioning model trained on Flickr8k and Flickr30k, with greedy and beam-search decoding and BLEU evaluation.
overview: An end-to-end deep-learning project — data merging, feature extraction, sequence modelling, decoding and evaluation — trained on a laptop GPU. The best checkpoint was chosen on validation loss at epoch 14 of 50, and beam search improves BLEU-4 from 0.172 to 0.191 on the test split.
role: Sole author.
collaboration: Individual project.
updated: 2026-08-18
---

## Problem

Captioning is a compact test of the whole deep-learning loop: a visual encoder, a language model conditioned on it, a decoding strategy, and a metric that only partly agrees with people. It is also a good place to be honest about what a classic architecture can and cannot do.

## Data

| Dataset | Images | Captions |
|---|---|---|
| Flickr8k | 8,092 | 40,455 |
| Flickr30k | 31,783 | 158,414 |
| **Merged (as used)** | **31,783** | **158,841** |

Split by image, not by caption, so no image appears in two splits: 25,427 train, 3,178 validation, 3,178 test (`saved_models/dataset_split.json`).

## Method

- **Encoder:** DenseNet201 pretrained on ImageNet, frozen, classifier removed; 1,920-dimensional features extracted once so training fits on a laptop GPU (RTX 4050).
- **Decoder:** 300-d word embeddings and a 512-unit bidirectional LSTM; cross-entropy with label smoothing 0.1.
- **Vocabulary:** 9,848 tokens; maximum caption length 24, set at the 95th percentile of lengths rather than the maximum.
- **Decoding:** greedy and beam search (k = 5), compared side by side in a Streamlit app.

## Results

| Metric | Greedy | Beam (k = 5) |
|---|---|---|
| BLEU-1 | 0.582 | 0.604 |
| BLEU-2 | 0.385 | 0.408 |
| BLEU-3 | 0.254 | 0.276 |
| BLEU-4 | 0.172 | 0.191 |

Best validation loss **3.2736 at epoch 14** of 50 (training loss 3.0074 there), read from the committed `training_history_torch.json`. Training loss keeps falling to 2.74 by epoch 50 while validation loss does not improve — the checkpoint is taken at the minimum, not at the end.

The BLEU table is reported in the README from `evaluate.py`; the raw evaluation output is not yet committed, which is the first thing to fix.

## Limits

- No attention: the decoder sees one global image vector, so captions miss small or secondary objects.
- Frozen encoder: no fine-tuning of the last dense block.
- BLEU rewards n-gram overlap, not correctness; no CIDEr, METEOR or human evaluation yet.

## Next

Commit evaluation outputs; add an attention decoder and report it as an ablation against this baseline; add CIDEr; fine-tune the final DenseNet block as a second ablation.
