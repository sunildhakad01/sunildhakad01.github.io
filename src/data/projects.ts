import type { Project } from './types';

const GH = 'https://github.com/sunildhakad01';
const MV = `${GH}/MediVault-AI-Integrated-health/blob/main`;
const SS = `${GH}/sewasetu-assistant/blob/main`;
const IC = `${GH}/Automatic_image_captioning_project_CNN_LSTM/blob/main`;
const SN = `${GH}/SentiNel/blob/main`;
const PM = `${GH}/PharMatrix/blob/main`;
const LA = `${GH}/LatentAlpha/blob/main`;

/**
 * Curated, not chronological. Order and selection come from the weighted scoring in the audit report.
 * Rules: every Evidence entry links to the file it comes from; nothing here claims more than that file says.
 */
export const projects: Project[] = [
  {
    id: 'medivault',
    title: 'MediVault',
    kicker: 'Health records · Retrieval-augmented AI · Secure platform',
    oneLiner: 'Patient-controlled health records with AI-Vaidya, a consent-aware clinical retrieval assistant.',
    problem:
      "A patient's history in India is spread across paper prescriptions, lab reports and hospital files that rarely travel with them. Doctors in small clinics treat with part of the picture, which leads to repeated tests and missed drug interactions.",
    built:
      'A multi-tenant platform in which the patient grants and revokes access record by record, every access lands in a hash-chained audit, and AI-Vaidya — a retrieval-augmented assistant — works only on what the clinician is allowed to see.',
    why: 'Health data is where AI is most useful and least forgiving. The engineering problem is making the safe path the only path.',
    complexity: [
      'Row-level security on every request; the tenant is resolved from the database, never from input',
      'Append-only consent events and a hash-chained, periodically sealed access audit',
      'AI service reachable only with a 60-second Ed25519 token the API signs over the request body',
      'Hybrid retrieval (dense + BM25, reciprocal rank fusion), reranking, RAPTOR summaries and a knowledge graph, scored against a golden set',
      'BullMQ workers, transactional outbox, idempotency keys, two or more API replicas',
    ],
    stack: ['TypeScript', 'Node.js · Express 5', 'Next.js 15', 'PostgreSQL 17', 'Prisma', 'Valkey', 'BullMQ', 'Docker', 'Caddy', 'Prometheus · Grafana', 'Vitest · Playwright · k6'],
    categories: ['genai', 'software', 'data', 'health'],
    evidence: [
      { value: '12 / 13', label: 'TRL-4 lab validation items met, on synthetic data', source: { text: 'TRL4_EVIDENCE.md', href: `${MV}/docs/validation/TRL4_EVIDENCE.md` } },
      { value: '68', label: 'end-to-end journeys passing (V1)', source: { text: 'TRL4_EVIDENCE.md', href: `${MV}/docs/validation/TRL4_EVIDENCE.md` } },
      { value: '1,050', label: 'virtual users held for 20 min in the OPD-surge load test', source: { text: 'TRL4_EVIDENCE.md · V7', href: `${MV}/docs/validation/TRL4_EVIDENCE.md` } },
      { value: '65.3 %', label: 'retrieval recall@5 after corpus repair — below its 75 % floor', source: { text: 'phase11-gate.md', href: `${MV}/docs/validation/reports/phase11-gate.md` } },
    ],
    status: 'Lab-validated prototype · not production-ready',
    domain: 'Healthcare · Retrieval-augmented AI',
    tags: ['Python', 'PostgreSQL', 'React', 'Node.js', 'RAG'],
    result: '12 of 13 lab-validation items met, on synthetic data',
    caveat: 'A lab-validated prototype, not production-ready. The earlier blockchain version is archived.',
    repo: `${GH}/MediVault-AI-Integrated-health`,
    rank: 2,
    tier: 'flagship',
    caseStudy: true,
    diagram: [
      {
        id: 'edge',
        name: 'Edge',
        summary: 'The only published service. Everything else is on a private network.',
        nodes: [
          { label: 'Caddy', detail: 'TLS, Coraza WAF with the OWASP Core Rule Set, per-address rate limits, size limits per path.' },
          { label: 'Rate limits', detail: 'Per address, then per account, shared across replicas through Valkey; in-process if Valkey is down.' },
        ],
      },
      {
        id: 'app',
        name: 'Application',
        summary: 'Every route is declared through a policy registry; the API refuses to start if a route has none.',
        nodes: [
          { label: 'Web · Next.js 15', detail: 'Talks only to the API. Per-request CSP nonce; nothing auth-related in web storage.' },
          { label: 'API · Express 5', detail: 'Session → resource → authorization → one RLS-scoped transaction → audit row → commit. Stateless, N replicas.' },
          { label: 'Workers · BullMQ', detail: 'Audit sealing, outbox delivery, reminders, retention. One schedule across replicas; dead-letter queue.' },
        ],
      },
      {
        id: 'ai',
        name: 'Intelligence',
        summary: 'The API decides tier, patient scope and consent; the AI service only answers what the API signed.',
        nodes: [
          { label: 'AI-Vaidya', detail: 'Verifies a 60-second Ed25519 token bound to the body, checks red flags first, de-identifies before any provider, enforces deadlines and daily caps.' },
          { label: 'Retrieval', detail: 'Query transformation, hybrid retrieval, reranker, RAPTOR summaries, knowledge graph, semantic cache; retrieval runs in a worker thread.' },
          { label: 'Guards', detail: 'Text-to-SQL guard over aggregate tables, safety filter that judges but never rewrites, clinical boundary, degraded mode.' },
        ],
      },
      {
        id: 'data',
        name: 'Data',
        summary: 'Consent, audit and clinical history are append-only. Money is integer paise.',
        nodes: [
          { label: 'PostgreSQL 17', detail: 'Row-level security per request under a least-privilege role; separate roles for migrations, sealing, AI read-only and monitoring.' },
          { label: 'Encrypted file store', detail: 'Files chunked into PostgreSQL with AES-256-GCM per-file keys wrapped by a KEK; type sniffing, virus scan, metadata stripping.' },
          { label: 'Backups', detail: 'pgBackRest full + WAL, encrypted. Restore drill recovered in 576 s.' },
        ],
      },
    ],
  },
  {
    id: 'seva-setu',
    title: 'Seva Setu, agent-ready',
    kicker: 'Agentic AI · Model Context Protocol · Evaluation',
    oneLiner: 'AI assistants that can help a citizen apply for a pension — without ever becoming the system of record.',
    problem:
      'An Old Age Pension portal (a provided system for a fictional state) works for people who can use a website. Many applicants are elderly and apply through a grandchild, a shared phone or a kiosk. The task was to let any AI assistant help them, and help a block officer decide, through an official channel.',
    built:
      'Two MCP servers — citizen and officer — over streamable HTTP, signing people in through the portal’s own OAuth. The servers hold no credentials and have no route to the database; every action goes through the same validation functions the web form uses.',
    why: 'Agents on public services fail in two ways: they do more than a person could, or they are believed when they should not be. Both are solved on the server, not in the prompt.',
    complexity: [
      'Parity by construction: MCP servers cannot reach Postgres; a parity eval runs 12 input sets through web and assistant and compares stored rows field by field',
      'OAuth with dynamic client registration and PKCE through the portal’s own sign-in — no API keys',
      'The declaration is confirmed by a 6-digit SMS code bound to exactly the details being stored',
      'No tool returns more than the last four digits of an account; documents and, optionally, bank details go through one-time portal links instead of the model',
      'Sessions end on request, after 20 idle minutes and after 2 hours — checked on every call, so revocation is immediate',
      'Runs on a 1 GB always-free VM with a one-command deploy',
    ],
    stack: ['Python', 'Flask', 'MCP (streamable HTTP)', 'OAuth 2 · PKCE', 'PostgreSQL', 'Docker Compose', 'Caddy', 'GCP'],
    categories: ['genai', 'software', 'ai-ml'],
    evidence: [
      { value: '31 / 31', label: 'scripted persona scenarios passing against the live deployment', source: { text: 'EVALS.md', href: `${SS}/EVALS.md` } },
      { value: '159 / 159', label: 'database-state checks in the same run', source: { text: 'EVALS.md', href: `${SS}/EVALS.md` } },
      { value: '7 / 7', label: 'conversations with a real client and a small model — “passes when run”, not “always passes”', source: { text: 'EVALS.md', href: `${SS}/EVALS.md` } },
    ],
    status: 'Deployed on a GCP e2-micro VM (October 2026)',
    domain: 'Agentic AI · Public services',
    tags: ['Python', 'MCP', 'OAuth 2 · PKCE', 'PostgreSQL', 'Agent evals'],
    result: '31 / 31 persona scenarios passing on the live deployment',
    repo: `${GH}/sewasetu-assistant`,
    demo: 'https://35-224-187-195.sslip.io/',
    rank: 1,
    tier: 'flagship',
    caseStudy: true,
    diagram: [
      {
        id: 'clients',
        name: 'Assistants',
        summary: 'Any MCP client: Claude, Cursor, VS Code, or a custom agent.',
        nodes: [
          { label: 'Citizen assistant', detail: 'Signs in with mobile + OTP through the portal’s OAuth page; PKCE; token issued for one exact URL.' },
          { label: 'Officer assistant', detail: 'Signs in with the officer’s own login; only enabled blocks are served.' },
        ],
      },
      {
        id: 'mcp',
        name: 'MCP servers',
        summary: 'No credentials, no rules, no state, and no network route to the database.',
        nodes: [
          { label: 'mcp-citizen', detail: 'Start, fill, review and submit an application; one-time upload and bank-details links.' },
          { label: 'mcp-officer', detail: 'List and open cases, decide with a reason; each decision needs the case_version from opening it. No bulk tool.' },
          { label: 'mcp-common', detail: 'Token verification and the single call into the portal, shared by both servers.' },
        ],
      },
      {
        id: 'portal',
        name: 'Portal (system of record)',
        summary: 'Changed as little as possible; every change is logged in NOTES.md.',
        nodes: [
          { label: 'agent_api.py', detail: 'The only door the MCP servers have; calls the same validate / create / decide functions as the web form.' },
          { label: 'SMS confirmation', detail: 'Texts the phone what will be stored and a code bound to it; the assistant must ask the human for it.' },
          { label: 'Audit trail', detail: 'Records the channel and who filled the form; DOB changes after an under-age refusal raise a red flag for the officer.' },
        ],
      },
      {
        id: 'evals',
        name: 'Evaluation',
        summary: 'Assertions on what is in the database afterwards, not on how an answer sounds.',
        nodes: [
          { label: 'Scripted suite', detail: '31 scenarios: happy paths, rejections, parity, adversarial skips, role abuse, the 15-day clock, shared-phone sessions.' },
          { label: 'Real-client suite', detail: 'A small model in Claude Code as the assistant, a second instance playing the persona.' },
          { label: 'Dashboard', detail: 'Every run and conversation published at /eval-dashboard/.' },
        ],
      },
    ],
  },
  {
    id: 'image-captioning',
    title: 'Image captioning',
    kicker: 'Deep learning · Vision + language',
    oneLiner: 'A DenseNet201 encoder and bidirectional LSTM decoder that describe a photograph in a sentence.',
    problem:
      'Caption generation is a compact test of the whole deep-learning loop: a visual encoder, a language model, a decoding strategy and a metric that only partly agrees with people.',
    built:
      'A PyTorch pipeline trained on Flickr8k and Flickr30k combined: frozen DenseNet201 features, a BiLSTM decoder with label smoothing, greedy and beam-search decoding, a BLEU-1…4 evaluation suite and a Streamlit app that compares decoders side by side.',
    why: 'It is the clearest place on this site where I trained a model end to end and measured it.',
    complexity: [
      '31,783 images and 158,841 captions merged into one split (25,427 / 3,178 / 3,178 images)',
      'Features pre-extracted once (1,920-d), so training runs on a laptop GPU',
      'Vocabulary of 9,848 tokens; maximum length set at the 95th percentile of caption lengths',
      'Best checkpoint chosen on validation loss (epoch 14 of 50), not on the last epoch',
    ],
    stack: ['Python', 'PyTorch', 'CUDA', 'DenseNet201', 'BiLSTM', 'BLEU (own implementation)', 'Streamlit'],
    categories: ['ai-ml', 'data'],
    evidence: [
      { value: '3.27', label: 'best validation loss, epoch 14 of 50', source: { text: 'training_history_torch.json', href: `${IC}/saved_models/training_history_torch.json` } },
      { value: '0.191', label: 'BLEU-4 with beam search (k = 5); 0.172 greedy', source: { text: 'README · evaluation output not committed', href: `${IC}/README.md` }, reported: true },
      { value: '9,848', label: 'token vocabulary, 24-token maximum caption', source: { text: 'train_config_torch.json', href: `${IC}/saved_models/train_config_torch.json` } },
    ],
    status: 'Trained model · local app',
    domain: 'Deep learning · Vision + language',
    tags: ['PyTorch', 'DenseNet201', 'BiLSTM', 'Beam search', 'BLEU'],
    result: 'Best validation loss 3.27 (epoch 14 of 50)',
    repo: `${GH}/Automatic_image_captioning_project_CNN_LSTM`,
    rank: 7,
    tier: 'supporting',
    caseStudy: true,
  },
  {
    id: 'latentalpha',
    title: 'latentAlpha',
    kicker: 'Quantitative research · Financial machine learning · Evolutionary search',
    oneLiner: 'A reproducible research engine that tests whether factors, machine learning or evolved formulas can rank US stocks well enough to survive costs.',
    problem:
      'Backtests are easy to flatter: future data leaks in, failed attempts go uncounted, and the final test gets looked at more than once. A good-looking result then says little.',
    built:
      'A pipeline from 14.9 million daily price rows to 60 factors, ridge, Elastic Net and LightGBM models, a DEAP search over symbolic formulas and a cost-aware backtest, with rules fixed in advance and a final holdout opened once. A nine-page Streamlit terminal shows the published totals.',
    why: 'It is built so that it could fail, and it did: no reliable advantage was found. The method and the count of attempts are what make that answer worth reading.',
    complexity: [
      'Every one of the 60 factors is tested by changing later prices and checking that earlier values do not move',
      'Walk-forward validation with a gap for unfinished returns; no shuffled splits',
      'Evolved formulas run in an interpreter with a fixed list of operators; nothing is executed as code',
      'Newey–West errors, block bootstrap, false-discovery control, probability of overfitting and deflated Sharpe ratio',
      'Controls on invented markets: planted effects are found, and noise stays noise',
    ],
    stack: ['Python 3.11', 'Polars', 'DuckDB · Parquet', 'LightGBM', 'scikit-learn', 'DEAP', 'Optuna', 'CVXPY', 'SHAP', 'Statsmodels', 'Streamlit · Plotly', 'uv', 'GitHub Actions'],
    categories: ['ai-ml', 'data', 'quant', 'research'],
    evidence: [
      { value: '0 / 60', label: 'factors passed the test fixed in advance, in development and in the holdout', source: { text: 'EXPERIMENT_RESULTS.md', href: `${LA}/docs/EXPERIMENT_RESULTS.md` } },
      { value: '18,702', label: 'attempts on real returns, all counted, including 16,505 the first reports had left out', source: { text: 'EXPERIMENT_RESULTS.md', href: `${LA}/docs/EXPERIMENT_RESULTS.md` } },
      { value: '13 / 13', label: 'result tables rebuilt identically from a fresh copy with one command', source: { text: 'ACCEPTANCE_REPORT.md', href: `${LA}/docs/ACCEPTANCE_REPORT.md` } },
      { value: '816', label: 'automated tests passing, with 91 % coverage', source: { text: 'ACCEPTANCE_REPORT.md', href: `${LA}/docs/ACCEPTANCE_REPORT.md` } },
    ],
    status: 'Version 1.0.0 · research project, not a trading system',
    domain: 'Quantitative finance · Machine learning',
    tags: ['Python', 'LightGBM', 'DEAP', 'Polars', 'Walk-forward tests'],
    result: '13 of 13 result tables reproduce, and the answer is no: 0 of 60 factors passed',
    caveat: 'No reliable advantage was found. The data holds only securities still trading in 2017, so results carry survivorship bias and are not achievable returns.',
    repo: `${GH}/LatentAlpha`,
    demo: 'https://latentalpha.streamlit.app/',
    rank: 3,
    tier: 'flagship',
    caseStudy: true,
    diagram: [
      {
        id: 'data',
        name: 'Data',
        summary: 'Downloaded, fixed by checksum, and never republished.',
        nodes: [
          { label: 'Checked panel', detail: '14.9 million daily rows of 7,163 US securities, 1962 to 2017. 271 rows failed the checks and were set aside.' },
          { label: 'Universe', detail: 'The 200 most traded stocks, chosen again every 63 sessions from earlier data only.' },
          { label: 'Holdout guard', detail: 'Development commands never load holdout prices. The holdout command ran once and refuses to run again.' },
        ],
      },
      {
        id: 'signals',
        name: 'Signals',
        summary: 'Three ways to rank stocks, compared under the same windows.',
        nodes: [
          { label: '60 factors', detail: 'From price and volume, each with a formula, a reason and an expected direction.' },
          { label: 'Models', detail: 'Ridge, Elastic Net, LightGBM regression and LambdaRank, tuned with Optuna, against simple scores.' },
          { label: 'Symbolic search', detail: 'DEAP evolves formulas from 19 factors; 2,060 were tried in the main search.' },
        ],
      },
      {
        id: 'evaluation',
        name: 'Evaluation',
        summary: 'Decide at the close, trade at the next open, pay costs.',
        nodes: [
          { label: 'Portfolios', detail: 'Simple weights and constrained optimisation with CVXPY, valued daily after costs.' },
          { label: 'Statistics', detail: 'Newey–West errors, block bootstrap, false-discovery control, probability of overfitting, deflated Sharpe ratio.' },
          { label: 'Attribution', detail: 'Six risk factors separate a new effect from known risk.' },
        ],
      },
      {
        id: 'publication',
        name: 'Publication',
        summary: 'Only reviewed totals leave the research side.',
        nodes: [
          { label: 'Artifacts', detail: 'Aggregate tables and model reports. No raw or per-security market data.' },
          { label: 'Streamlit terminal', detail: 'Nine pages that read the published totals and never import the research package.' },
          { label: 'GitHub Actions', detail: 'Tests, a full research run compared with the published tables, and a checksummed release.' },
        ],
      },
    ],
  },
  {
    id: 'pharmatrix',
    title: 'PharMatrix',
    kicker: 'Knowledge graphs · Graph neural networks · Drug safety',
    oneLiner: 'A drug-drug interaction predictor over a biomedical knowledge graph, whose trained model runs entirely in the browser.',
    problem:
      'Interaction catalogues are incomplete, and no trial tests every pair a patient might be prescribed. Published models report high accuracy on this task, but much of that number comes from how the test set is built rather than from biology.',
    built:
      'A relational graph neural network over the redistributable half of Hetionet, with labels from DrugCentral. Classical baselines are implemented first under identical protocols, and the trained decoder is exported to ONNX and served from a static site with no backend.',
    why: 'It measures the shortcuts that make this task look easier than it is, and publishes them next to the headline number instead of behind it.',
    complexity: [
      'Degree-aware negative sampling, because drug degree alone reaches 0.9229 AUROC under the usual uniform sampling',
      'Drug-disjoint splits with canonicalised pairs; no test edge reaches the encoder',
      'Per-element licence filtering: 51.7 % of Hetionet is redistributable, and only that part is trained on',
      'Python-to-browser numerical parity verified to 1.9e-06 before any release, in a real browser in CI',
      'Byte-identical model exports from a seed, and a technical report generated from the results files',
    ],
    stack: ['Python', 'PyTorch', 'RDKit', 'scikit-learn', 'XGBoost', 'ONNX Runtime Web', 'React', 'TypeScript', 'Vite', 'Playwright', 'GitHub Actions'],
    categories: ['ai-ml', 'health', 'research'],
    evidence: [
      { value: '0.9621', label: 'AUROC on held-out pairs with degree-aware negatives, against 0.9343 for the best classical baseline', source: { text: 'technical_report.md', href: `${PM}/docs/technical_report.md` } },
      { value: '0.9229', label: 'AUROC from drug degree alone, under the sampling this literature usually reports', source: { text: 'baseline_findings.md', href: `${PM}/docs/baseline_findings.md` } },
      { value: '0.076', label: 'Spearman correlation between the graph evidence shown to a reader and the model’s own ranking', source: { text: 'explainability_findings.md', href: `${PM}/docs/explainability_findings.md` } },
      { value: '4.87 %', label: 'of possible drug pairs carry a label, against 50 % in the evaluation folds', source: { text: 'calibration_findings.md', href: `${PM}/docs/calibration_findings.md` } },
    ],
    status: 'Live demo · research platform, not a clinical tool',
    domain: 'Drug safety · Graph machine learning',
    tags: ['PyTorch', 'Knowledge graph', 'R-GCN', 'ONNX Runtime Web', 'React'],
    result: 'AUROC of 0.9621, against 0.9343 for the best classical baseline',
    caveat: 'Labels are class-level rules, 40.5 % confirmed by curated pairs. Drug degree alone scores 0.9229, and the model does not generalise to drugs it has not seen.',
    repo: `${GH}/PharMatrix`,
    demo: 'https://sunildhakad01.github.io/PharMatrix/',
    rank: 4,
    tier: 'flagship',
    caseStudy: true,
    diagram: [
      {
        id: 'data',
        name: 'Graph and labels',
        summary: 'Only the part of the graph that may be redistributed is used.',
        nodes: [
          { label: 'Hetionet v1.0', detail: '47,031 nodes and 2,250,197 edges. An edge is kept only if it and both of its endpoints carry a redistributable licence: 1,162,248 edges, 51.7 %.' },
          { label: 'DrugCentral labels', detail: 'Class-level interaction rules expanded to 16,864 pairs over 833 drugs. 40.5 % are confirmed by curated pairs.' },
          { label: 'RDKit features', detail: 'Molecular features from InChI strings; all 1,552 compounds parse.' },
        ],
      },
      {
        id: 'protocol',
        name: 'Protocol',
        summary: 'Two splits, two negative samplers and three seeds, the same for every model.',
        nodes: [
          { label: 'Splits', detail: 'Random-pair and drug-disjoint. Pairs are put in a fixed order first, so A–B and B–A cannot land in different folds.' },
          { label: 'Degree-aware negatives', detail: 'Match how often each drug appears among the positives, which removes most of the popularity shortcut.' },
          { label: 'Baselines', detail: 'Degree only, molecular similarity, logistic regression, random forest, gradient boosting and a small MLP.' },
        ],
      },
      {
        id: 'model',
        name: 'Model',
        summary: 'A relational graph network with a symmetric decoder, written directly in PyTorch.',
        nodes: [
          { label: 'R-GCN encoder', detail: 'Basis decomposition across relations; messages are averaged, so a hub does not win on connection count alone.' },
          { label: 'Pair decoder', detail: 'Scores the product and absolute difference of two embeddings, so the order of the drugs cannot matter.' },
          { label: 'Export', detail: '55,105 parameters to ONNX. The export stops if Python and the browser disagree by more than 1e-05.' },
        ],
      },
      {
        id: 'browser',
        name: 'Browser',
        summary: 'A static site with no inference server.',
        nodes: [
          { label: 'ONNX Runtime Web', detail: 'Runs the trained decoder on precomputed drug embeddings, on the visitor’s device.' },
          { label: 'Base-rate correction', detail: 'Every score is shown with its meaning at the observed 4.87 % rate: 0.90 becomes about one in three.' },
          { label: 'Graph evidence', detail: 'Shared genes, pathways and side effects, labelled as checkable biology and not as the model’s reason.' },
        ],
      },
    ],
  },
  {
    id: 'sentinel',
    title: 'SentiNel',
    kicker: 'Online learning · Concept drift · Fraud detection',
    oneLiner: 'A fraud detection system that keeps learning when fraud patterns change, compared live with a model that does not.',
    problem:
      'Fraudsters change tactics, and a model trained on old fraud quietly stops working. The labels that would reveal it arrive late.',
    built:
      'An XGBoost champion combined with online learners, drift detectors that watch delayed labels, and a champion–challenger check that every retrained model must pass. The dashboard runs the real Python models in the browser, without a server.',
    why: 'It treats a model as something that ages, and measures what adapting gains and where it costs more.',
    complexity: [
      'Score first, learn later: no component sees a label before its simulated arrival time',
      'Benchmark of eight systems in seven scenarios over five held-out seeds (280 runs), with ablations',
      'A retrained model replaces the champion only if it wins on held-out data',
      'One Python package runs in the browser (Pyodide), in a FastAPI service and in GitHub Actions',
    ],
    stack: ['Python', 'XGBoost', 'River', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Pyodide', 'Docker', 'GitHub Actions'],
    categories: ['ai-ml', 'data', 'software'],
    evidence: [
      { value: '0.434', label: 'PR-AUC after sudden drift, against 0.093 for a frozen XGBoost model', source: { text: 'technical_report.md', href: `${SN}/docs/technical_report.md` } },
      { value: '−19 %', label: 'simulated cost after sudden drift, against the frozen model', source: { text: 'technical_report.md', href: `${SN}/docs/technical_report.md` } },
      { value: '280', label: 'benchmark runs: eight systems, seven scenarios, five held-out seeds', source: { text: 'technical_report.md', href: `${SN}/docs/technical_report.md` } },
      { value: '+7 %', label: 'simulated cost under recurring drift: here the frozen model was cheaper', source: { text: 'technical_report.md', href: `${SN}/docs/technical_report.md` } },
    ],
    status: 'Live demo · research prototype on simulated payments',
    domain: 'Fraud detection · Online learning',
    tags: ['Python', 'XGBoost', 'Online learning', 'Drift detection', 'React'],
    result: 'PR-AUC of 0.434 after sudden drift, against 0.093 for a frozen model',
    caveat: 'Simulated payments and costs. Most of the gain comes from online learning, and with recurring drift it cost 7 % more than the frozen model.',
    repo: `${GH}/SentiNel`,
    demo: 'https://sunildhakad01.github.io/SentiNel/',
    rank: 5,
    tier: 'flagship',
    caseStudy: true,
    diagram: [
      {
        id: 'stream',
        name: 'Stream',
        summary: 'Payments arrive in order; their labels arrive later.',
        nodes: [
          { label: 'Simulator', detail: 'Payments with controlled drift, about 2 % fraud, and legitimate lookalikes of every fraud pattern.' },
          { label: 'Features', detail: 'Twenty point-in-time features from earlier events only, in bounded memory.' },
          { label: 'Label scheduler', detail: 'Verified labels arrive after a random delay, six hours on average. Corrections and duplicates are handled.' },
        ],
      },
      {
        id: 'models',
        name: 'Models',
        summary: 'A batch champion and two online learners, blended.',
        nodes: [
          { label: 'XGBoost champion', detail: 'Tuned with Optuna and calibrated on later data.' },
          { label: 'Online learners', detail: 'An Adaptive Random Forest and a logistic regression that learn from every label.' },
          { label: 'Blend', detail: 'Log-odds weighted by recent class-balanced loss, then calibrated. Thresholds are tuned again every 1,000 labels, on past data only.' },
        ],
      },
      {
        id: 'adapt',
        name: 'Adaptation',
        summary: 'An alarm is not an event, and a new model is not a better one.',
        nodes: [
          { label: 'Drift detectors', detail: 'Errors on fraud and on legitimate payments are watched separately. A second statistical test must confirm each alarm.' },
          { label: 'Challenger', detail: 'Trained on recent labels and compared on held-out labels neither model has seen.' },
          { label: 'Promotion gate', detail: 'At least 12 frauds in the holdout, PR-AUC higher by 0.02, and simulated cost at most 1.05 times the champion’s.' },
        ],
      },
      {
        id: 'runtime',
        name: 'Runtime',
        summary: 'One Python package runs unchanged in three places.',
        nodes: [
          { label: 'Browser', detail: 'Pyodide in a Web Worker: the public demo needs no server.' },
          { label: 'API (optional)', detail: 'FastAPI and PostgreSQL with one deliberate writer. Not deployed yet.' },
          { label: 'GitHub Actions', detail: 'Tests, benchmark and retraining. A person reviews every new champion before it is merged.' },
        ],
      },
    ],
  },
  {
    id: 'episense',
    title: 'EpiSense',
    kicker: 'Time-series forecasting · Public health',
    oneLiner: 'A dengue forecasting app for Kerala’s 14 districts, scored month by month against a simple baseline.',
    problem:
      'A forecast is only useful if it beats the obvious guess. For monthly disease counts that guess is “the same as last month”, and it is harder to beat than it looks.',
    built:
      'An XGBoost model with lag, trend and seasonal features, trained on ten years of confirmed cases from the Kerala Health Department, with a Streamlit app that shows next month’s forecast, a likely range and how past forecasts did.',
    why: 'It shows the whole forecasting loop: finding data that can be trusted, a fair baseline, and a test on months the model has not seen.',
    complexity: [
      'Walk-forward test: 336 forecasts over 24 months, retrained each month on earlier data only',
      'Settings tuned on 2021–2023; 2024–2025 used only for scoring',
      'Automated tests change future data and check that features and forecasts do not move',
      'Yearly totals checked against national figures; other Indian sources rejected for under-reporting and likely entry errors',
    ],
    stack: ['Python', 'XGBoost', 'pandas', 'Streamlit', 'Plotly', 'pytest'],
    categories: ['ai-ml', 'data', 'health'],
    evidence: [
      { value: '56.9', label: 'RMSE in cases, against 74.5 for “same as last month”', source: { text: 'metrics.csv', href: `${GH}/EpiSense/blob/main/results/metrics.csv` } },
      { value: '45.7 %', label: 'MAPE, against 59.5 % for the baseline', source: { text: 'metrics.csv', href: `${GH}/EpiSense/blob/main/results/metrics.csv` } },
    ],
    status: 'Live demo · data to December 2025',
    domain: 'Forecasting · Public health',
    tags: ['Python', 'XGBoost', 'pandas', 'Streamlit', 'Walk-forward tests'],
    result: '24 % lower RMSE than the baseline over 336 test forecasts',
    caveat: 'The gain comes from 2024; in 2025 the baseline had slightly lower RMSE. Data ends in December 2025.',
    repo: `${GH}/EpiSense`,
    demo: 'https://sunildhakad01-episense-app-q7mhup.streamlit.app/',
    rank: 6,
    tier: 'supporting',
    caseStudy: false,
  },
  {
    id: 'dhakad-trading',
    title: 'Dhakad Pro Trading',
    kicker: 'Quantitative analytics · Backtesting',
    oneLiner: 'An options-analysis platform for NSE/BSE that only reports out-of-sample, cost-adjusted backtests.',
    problem:
      'Retail options tools show indicators in isolation and backtests that include the data they were tuned on. Both make a weak signal look strong.',
    built:
      'A FastAPI backend that combines an indicator engine, option-chain analytics (PCR, max pain, IV skew, OI build-up), index breadth and headline sentiment into one confluence vote, plus a walk-forward backtester with slippage, brokerage and STT.',
    why: 'Finance is where a flattering number is easiest to produce. The design goal was to make that hard.',
    complexity: [
      'A module that cannot be computed is left out of the vote instead of counted as neutral',
      'A signal fires only when at least 60 % of voting modules agree; otherwise NO_TRADE',
      'Walk-forward backtest; only out-of-sample statistics are reported',
      'Order placement hard-gated behind LIVE_TRADING=false by default',
    ],
    stack: ['Python', 'FastAPI', 'pandas', 'NumPy', 'SQLite', 'Kotak NEO API', 'Lightweight Charts'],
    categories: ['data', 'software', 'quant'],
    evidence: [],
    status: 'Personal analysis tool · no performance claims',
    domain: 'Quantitative finance · Backtesting',
    tags: ['Python', 'FastAPI', 'pandas', 'Options analytics', 'Walk-forward tests'],
    caveat: 'No returns are claimed; live order placement is off by default.',
    repo: `${GH}/Dhakad-trading`,
    rank: 8,
    tier: 'supporting',
    caseStudy: false,
  },
  {
    id: 'somato3d',
    title: 'Somato3D',
    kicker: '3D graphics · Health education',
    oneLiner: 'A browser-based 3D anatomy atlas with exercise-to-muscle mapping and cross-section slicing.',
    problem: 'Anatomy is spatial, and most study tools are flat.',
    built:
      'A Three.js atlas of 2,500+ named structures from the Z-Anatomy / BodyParts3D models, with seven toggleable layers, clipping planes, an exploded view, and 876 exercises mapped to the muscles they recruit.',
    why: 'Range: real-time graphics, asset pipelines and careful licensing of open scientific data.',
    complexity: ['Model conversion and simplification pipeline (tools/)', 'Planar clipping with capped cuts', 'Workout heatmap computed per muscle group'],
    stack: ['JavaScript', 'Three.js', 'WebGL 2', 'Vite'],
    categories: ['software', 'health'],
    evidence: [],
    status: 'Working web app',
    domain: '3D graphics · Health education',
    tags: ['Three.js', 'WebGL 2', 'JavaScript', 'Vite'],
    repo: `${GH}/Somato3D`,
    demo: 'https://sunildhakad01.github.io/Somato3D/',
    rank: 9,
    tier: 'range',
    caseStudy: false,
  },
  {
    id: 'stockgyan',
    title: 'StockGyan AI',
    kicker: 'Market dashboard · Interface prototype',
    oneLiner: 'A React dashboard for browsing stock trends and multi-horizon forecasts — an interface prototype whose forecasts are not yet model output.',
    problem: 'Retail investors get charts or predictions, rarely both in one readable place.',
    built: 'A React + TypeScript interface with interactive price charts and forecast panels.',
    why: 'Practice in presenting financial data clearly — and a reminder to label a prototype as one.',
    complexity: ['Interactive charting and multi-horizon views'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    categories: ['software', 'quant'],
    evidence: [],
    status: 'Interface prototype',
    domain: 'Financial data · Interface',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Data visualisation'],
    caveat: 'In the current code, prices and forecasts are generated with Math.random() — illustrative only, not predictions.',
    repo: `${GH}/StockGyan--Stock-price-prediction-using-ML`,
    demo: 'https://sunildhakad01.github.io/StockGyan--Stock-price-prediction-using-ML/',
    rank: 10,
    tier: 'range',
    caseStudy: false,
  },
];

export const byId = (id: string) => {
  const p = projects.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown project id: ${id}`);
  return p;
};

export const curated = projects.filter((p) => p.rank !== undefined).sort((a, b) => a.rank! - b.rank!);

/** The two levels every page, the search and the profile README share. */
export const flagships = curated.filter((p) => p.tier === 'flagship');
export const explorations = curated.filter((p) => p.tier !== 'flagship');
