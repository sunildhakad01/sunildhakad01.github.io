# Content inventory — source of truth

Every fact on the site comes from one of the data files below, and every entry carries a verification status.

| Status | Meaning | On the live site? |
|---|---|---|
| **verified** | Checked against a public record: repository, ORCID or DOI | Yes |
| **stated** | Stated by Sunil in writing (the redesign brief, which cites his resumes) | Yes |
| **confirm** | Sunil asked for it to be confirmed, or sources disagree | **No.** It appears only in preview builds (`PUBLIC_SHOW_PENDING=1`), with an orange "to confirm" tag |

A single field can also be pending (`pending: ['when']`). In that case the item is shown but that one field is hidden until confirmed.

Data files:
- `src/data/profile.ts`: identity, links, biography
- `src/data/projects.ts`: projects
- `src/data/research.ts`: publications
- `src/data/life.ts`: education, recognition, certifications, experience, leadership, writing, planning, markets
- `src/data/expertise.ts`: the atlas

> **The three resumes named in the brief have not been supplied yet.** Every "stated" item below comes from the brief's own text, which quotes them. When the resumes arrive, each row is checked against them and its status updated.

## 1. Identity and links

| Item | Value | Source | Status |
|---|---|---|---|
| Name | Sunil Dhakad | GitHub, ORCID | verified |
| Positioning | AI/ML Engineer · Data Scientist · Software Engineer | Brief | stated |
| GitHub | github.com/sunildhakad01 | — | verified |
| ORCID | 0009-0001-5793-9348 | pub.orcid.org | verified |
| Google Scholar | user=pIGQTKoAAAAJ | Supplied by Sunil | stated (Scholar is not reachable from the build environment) |
| Email | sunildhak3394@gmail.com | Supplied by Sunil, approved for public display | stated |
| LinkedIn | linkedin.com/in/sunil-dhakad | Confirmed by Sunil, 21 Dec 2026 | stated |
| Location | "India" (city not stated) | — | stated. Show a city or region? |
| Languages | Hindi, English | Brief | stated |

## 2. Education

| Stage | Institution | Board | Score | Years | Status |
|---|---|---|---|---|---|
| Class X | Kautilya Education Academy, Shajapur | CBSE | 95% | **year to confirm** | stated; year pending |
| Class XII | Kautilya Education Academy, Shajapur | CBSE | 91.33% | 2023 | stated; **stream/subjects to confirm** |
| B.Tech, AI & Data Science | Madhav Institute of Technology & Science (Deemed University), Gwalior | — | **CGPA 7.8 / 10, to confirm** | 2023–2027 | stated; CGPA pending |
| Coursework (10 subjects in brief) | — | — | — | — | **confirm against transcript** |

## 3. Scholarships and recognition

| Item | Details | Status |
|---|---|---|
| Reliance Foundation Undergraduate Scholarship | 2023–2027 | stated. No official link added: the programme site could not be checked from here |
| Aspire Leaders Program | 2025, completed with certificate | stated. **Designation: "Alumnus" (brief) or "Participant" (earlier site)?** |
| AIFEST, Chandigarh University | MediVault in top 30 of 500+ teams | stated. **Year missing** |
| WitchHunt AI Hackathon | Finalist | **confirm**: event date, ranking, evidence |

## 4. Certifications

| Course | Issuer | Length | Dates | Result | Status |
|---|---|---|---|---|---|
| Business Intelligence & Analytics | NPTEL · IIT Madras | 12 weeks | Jan–Apr 2026 | Elite + Silver, 82% | stated |
| Business Analytics & Data Mining Modeling using R (Part II) | NPTEL · IIT Roorkee | 4 weeks | **Jul–Aug 2025, to confirm against certificate** | Elite, 73% | stated; date pending |
| Aspire Leaders Program certificate | Aspire Institute | Programme | 2025 | Completed | stated |

No credential IDs or certificate images are published. If you send certificates, IDs stay off the site; only a public verification link, if you approve one, would be added.

## 5. Publications

| Title | Venue | Status | Source | Site |
|---|---|---|---|---|
| AI-Based Fault Detection and Feature Selection for Reliable Operation of PV-Based Industrial Microgrids | IEEE SEFET 2026 | Published · DOI 10.1109/SEFET69291.2026.11687182 | ORCID | verified, shown |
| Resilient IoT V2G Architecture with Degradation-Aware Scheduling and Intermittent Connectivity Support | IEEE RESEM 2026 | Published · DOI 10.1109/RESEM70152.2026.11721690 | ORCID | verified, shown |
| Consent-Gated Retrieval for Clinical RAG: Version-Aware Authorization and Revocation on Permissioned Blockchain | ICADCML 2027 | **Accepted (per resume)**. Has it changed? | Brief | **confirm**: authors, status, link |
| MediVault: A Cyber-Resilient Blockchain and AI Framework for Secure Healthcare IoT and Digital Twin Ecosystems | CRC Press / Taylor & Francis, book chapter, first author | **Unknown**: book title, editors, year, DOI or ISBN | Brief | **confirm** |

The two IEEE titles match their DOIs as listed in ORCID. They were not opened on IEEE Xplore, which is not reachable from here.

## 6. Experience

| Role | Organisation | Dates | Status |
|---|---|---|---|
| Co-founder & CEO (shown once, in Experience only) | MediVault Technologies Pvt. Ltd. | **to add** | stated |
| Data Analytics Intern | iStudio | — | **confirm**: everything (brief says "to verify") |
| Research / technical intern | NIT Calicut | — | **confirm**: everything |

## 7. Leadership and campus

| Role | Organisation | Status |
|---|---|---|
| Head of Content & Editing | Hindi Samiti, MITS-DU | stated. **Duration, and events (Tulsi Mahotsav, Sham-e-Ulfat, MITS Chaupal) with dates and your role: to confirm** |
| Exact designation? | Finance Club, MITS-DU | **confirm**, including the StockGro initiative and your role in it |
| Participant? | Yuva Sangam | **confirm** |
| Participant? | Youth Parliament | **confirm** |
| Participant? | Viksit Bharat Young Leaders Dialogue | **confirm** |
| Head Boy | Kautilya Education Academy | **confirm**: years |

## 8. Projects (from the repository audit)

Reviewed 28 December 2026 against the repositories. Five flagships get a homepage card and a case study; everything else sits under "More projects & explorations" on the homepage and in the archive. The GitHub profile README uses the same names, order and split.

| Rank | Project | Level | Why here |
|---|---|---|---|
| 1 | Seva Setu | Lead flagship | Agentic AI, live deployment, 31/31 scenarios and 159/159 checks: the strongest verified result on a running system |
| 2 | MediVault | Flagship | Deepest engineering. Kept proportionate: technical framing only, no company content |
| 3 | latentAlpha | Flagship | Leakage-controlled quantitative ML with a holdout opened once, 816 tests, and tables that reproduce with one command. The result is negative and is stated first. Any page that shows its returns must carry the survivorship warning from its `docs/DATA_SOURCES.md` |
| 4 | PharMatrix | Flagship | Graph neural network running in the browser, with the shortcuts behind the headline score measured |
| 5 | SentiNel | Flagship | Online learning under concept drift, 280-run benchmark and an ablation. The card says payments and costs are simulated, and that recurring drift costs 7 % more |
| 6 | EpiSense | More | Forecasting with a measured gain over a baseline (`results/metrics.csv`) and a live demo. The gain comes from 2024 and data ends in December 2025 |
| 7 | Image captioning | More, keeps its case study | Complete deep-learning loop, but a classic architecture without attention, and its BLEU table is not backed by a committed output file |
| 8 | Dhakad Pro Trading | More + Markets | Quant tooling. No returns claimed |
| 9 | Somato3D | More | Range: WebGL, health education |
| 10 | StockGyan AI | More + Markets | **Labelled as an interface prototype.** Its README claims ML forecasts, but the code generates prices and forecasts with `Math.random()` (`src/data/stocks.ts`) |
| — | AI-Vaidya | — | Not a separate repository. It is `services/ai-vaidya` inside MediVault, so it is covered there |

Commit counts in the case studies (28 December 2026, GitHub API): latentAlpha 47 of 49 commits authored by Claude; PharMatrix 29 of 31 credit it as co-author; SentiNel 22 of 22 authored by it.

Not shown: eshare-grid-connect and sun-spark-trade (template placeholder READMEs, hard-coded data), MediVault-old (archived predecessor), BHR-001, miva (early phase, proprietary licence, demo not answering on 28 December 2026), nextjs-boilerplate, LoginSystemProject (empty).

## 9. Skills in the brief that have no evidence yet

The atlas lists only skills backed by a project, paper, course or role. These are held back until there is something to point to:

NLP as a separate skill, Java, C++, Express, MySQL, MongoDB, Power BI, Microsoft Excel, data governance.

Send a project, course or certificate for any of these and they go back in.

## 10. Removed under the revised instructions

- The founder section ("From an idea to an institution").
- The `worksFor` MediVault entry in structured data.
- MediVault journey milestones.
- Company wording in the biography.
- The founder claims in the case-study front matter. "Co-founder and lead engineer" is now "Lead engineer".
- DPIIT, MSME, Startup India, incorporation, funding, incubation, pilots and customers. None of these appear anywhere.

## 11. Photographs (supplied by Sunil in chat, 21 Dec 2026)

| File | Source | Use | Processing |
|---|---|---|---|
| `src/assets/portrait.jpg` | Event portrait, 720×1080 | Homepage hero | Cropped to 540×675 (4:5) to remove the boxes and bottles at the left; metadata stripped; served as AVIF/WebP at 320/432/540 px |
| `src/assets/headshot.jpg` | Passport-style photo, 390×480 | Recruiter view | Border trimmed; EXIF stripped; 96/192 px |

No retouching beyond cropping. The source photo is 720 px wide, so the hero is capped at 540 px; a higher-resolution original would look sharper on large retina screens.

## 12. Confirmed by Sunil, 21 Dec 2026 (supersedes the rows above)

- **Education:** Class X completed in 2021. B.Tech CGPA 7.8, batch 2023–27. Coursework is still unconfirmed and hidden.
- **Publications:** the ICADCML 2027 paper and the CRC Press / Taylor & Francis chapter (first author) are both *accepted, publishing soon*. Authors and DOIs will be added on publication.
- **Leadership:**
  - Editorial & Research Head, Finance Club, MITS-DU.
  - Delegate, Yuva Sangam Phase 5.
  - Viksit Bharat Young Leaders Dialogue, reached the state level.
  - Head Boy at school.
  - Hindi Samiti events: Tulsi Mahotsav, debate competitions, Sham-e-Ulfat, MITS Chaupal.
- **Hackathons and challenges** (no ranks or team counts shown):
  - Health in Pixels at AIFEST, Chandigarh University: finalist.
  - WitchHunt AI Hackathon: finalist.
  - Lam Research Challenge, IISc Bangalore: participant.
  - Blockchain India Challenge: participant.
  - The earlier "top 30 of 500+" line is removed.
- **Certificates read directly (status `verified`).** Roll numbers, certificate IDs and serial numbers are not published.
  - Deep Learning for NLP: NPTEL, IIT Kharagpur, Jul–Oct 2026, 12 weeks, Elite, 63%.
  - AI for Economics: NPTEL, IIT Kharagpur, Jul–Sep 2026, 8 weeks, Elite, 60%.
  - OpenCV Bootcamp: OpenCV University, Certificate of Excellence, 100%, March 2026.
  - Blockchain Technology and its Applications: in-house workshop, Centre for AI, MITS-DU, 24 Feb 2025, certificate of participation.
- **Still hidden:**
  - iStudio and NIT Calicut internships;
  - Youth Parliament;
  - coursework;
  - the R course dates;
  - Aspire designation ("Alumnus" or "Participant");
  - Hindi Samiti duration.

## 13. Confirmed by Sunil, 21 Dec 2026 (later)

- Aspire Leaders Program: **Alumnus**. Shown in the hero as "Aspire Leaders Program Alumnus".
- Hindi Samiti, Head of Content & Editing: **2 years**.
- Finance Club, Editorial & Research Head: **1 year**.
- Location: **Gwalior, Madhya Pradesh, India** (Sunil, 21 Dec 2026).
- iStudio and NIT Calicut internships: **removed** at Sunil’s request (21 Dec 2026).
