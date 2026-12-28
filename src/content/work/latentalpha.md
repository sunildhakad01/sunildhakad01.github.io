---
project: latentalpha
description: A leakage-controlled study of factors, machine learning and evolved formulas on US stocks, with every attempt counted, a holdout opened once and a published null result.
overview: latentAlpha asks whether price and volume data can rank US stocks by next week's return well enough to survive costs. Sixty factors, tuned models and 2,060 evolved formulas were tested under rules fixed in advance, and the final years were opened once. On this data, no reliable advantage was found.
role: Project owner. Set the research question, the eleven build stages and their rules, and approved the data source, the deployment and the release.
collaboration: Built with Claude Code, which wrote code and documentation to those specifications; 47 of the 49 commits are authored by it. Decisions are logged in docs/DECISIONS.md.
updated: 2026-12-28
---

> **Read this with every figure below.** Universe: securities still trading in 2017, applied to earlier dates. Failed and acquired companies are missing. Results are affected by survivorship bias and are not achievable historical returns.

## Problem and motivation

It is easy to produce a backtest that looks good. Try enough ideas and one of them will. Let a little of the future into the inputs, forget the attempts that failed, or look at the final test twice, and the number improves again.

latentAlpha was built the other way round: fix the rules first, make leakage a failing test, count everything, and accept the answer.

## Data

| Item | Value |
|---|---|
| Source | 14.9 million daily rows, 7,163 US securities, 1962 to 2017, fixed by checksum |
| Universe | The 200 most traded stocks, chosen again every 63 sessions from earlier data |
| Development tests | 2011 to 2014 |
| Holdout | 2016 to November 2017, opened once on 27 December 2026 |

The data is downloaded by each user and never republished. The repository and the app contain reviewed totals only.

## Method

- **Factors.** Sixty from price and volume, each with a formula, a reason and an expected direction.
- **Models.** Ridge, Elastic Net, LightGBM regression and LambdaRank, compared with simple scores in expanding windows, with a gap for unfinished returns.
- **Symbolic search.** DEAP evolves formulas from 19 factors. An interpreter with a fixed list of operators evaluates them, so no generated text is ever run as code.
- **Backtest.** Decide at the close, trade at the next open, pay costs, value daily.
- **Statistics.** Newey–West errors, block bootstrap, false-discovery control, probability of overfitting and the deflated Sharpe ratio.

## Results

| Hypothesis | Conclusion |
|---|---|
| Single factors predict returns | Not supported: 0 of 60 passed |
| LightGBM adds value over simple models | Not supported |
| Evolved formulas help | Not supported: average IC fell from 0.024 in the search years to 0.004 afterwards |
| Effects vary by horizon or volatility | Not supported |
| Costs and risk erode gains | Partly supported, almost by construction |

One strategy was frozen before the holdout: each week, the ten stocks with the strongest 12-1 month momentum. Returns are per year, after costs of 10 bps:

| Period | Strategy | All eligible stocks | SPY |
|---|---|---|---|
| 2011 to 2014, development | 23.1% | 12.0% | 15.3% |
| 2016 to November 2017, holdout | **14.7%** | **19.1%** | 19.3% |

A strategy that led its universe by a wide margin in development trailed it once the final years were opened. Its ranking skill there was slightly negative (IC −0.0095, 95% interval −0.049 to 0.026).

## Can the pipeline find anything at all?

A null result only means something if the method can detect an effect. In invented markets with a planted effect, an IC of 0.046 was found in 10 of 10 runs and an IC of 0.019 in 3 of 10. In noise it found nothing. So a small real effect could have been missed, and the write-up says so.

## What went wrong on the way

- **The trial count was wrong.** The first reports counted 2,197 attempts. The final review found 16,505 more that had been run and published but not counted. The chance that momentum's lead is more than luck fell from 0.9% to 0.2%.
- **Later stock splits decided who was in the universe.** Volumes adjusted for future splits rounded to zero, which let the future into past membership. An audit found it; a regression test now covers it.
- **Some tests could not fail.** Of 32 mistakes planted on purpose, eleven went unnoticed at first. All are now caught except one that has no effect.

## Limits

- Companies that failed or were acquired before 2017 are missing. No free source that was examined fixes this.
- Four development years and 200 stocks are too little to confirm small effects.
- The holdout has now been used. Any further idea needs new data.
- The method is not new, and nothing here is a trading system or advice. No broker is connected and no orders are sent.
