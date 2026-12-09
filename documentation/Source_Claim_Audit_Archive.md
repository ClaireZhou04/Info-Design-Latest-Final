# Archive — previous website audit

This is the historical audit for the former layout. For the current redesign see [Source audit](Source_Claim_Audit_Final.md).

# AI Usage — source-to-claim audit and copy revisions

Audit date: 2026-12-01. Website: `AI_Usage_Source_Verified.html`.

## Scope / measurement rules

- **RPS occupation adoption**: weighted share of surveyed workers within each occupation who reported using **generative AI for their job**. Pool of four RPS survey waves August 2025, November 2025, February 2026 and May 2026; occupations with fewer than 20 unweighted respondent observations have unpublished rates. Quiz uses 75 non-suppressed SOC *minor* categories.
- **RPS detailed work-activity adoption**: weighted share of performed task observations reported as assisted by genAI. The denominator is people who **perform the task**, not the entire workforce. In RPS, the reported regularly assisted tasks are elicited after selecting up to 10 relevant O*NET activities for the worker's occupation.
- **Gallup**: broader workplace *AI* use (not specifically restricted to generative AI); the thresholds daily / weekly-or-more / yearly-or-more are cumulative and not additive. Industry figure only displays three reported leading industries, not all ten.
- **Census HTOPS**: respondents using broadly defined AI at work in the prior week were asked how many additional hours their work would have required without AI; this is self-reported time saved, not causal productivity measurement.
- **Three SOC levels** in different charts must not be interpreted as one unified ranking: Figure 4 is **major** (22 categories); Figure 5 **minor** (75 non-suppressed); Figure 6 **broad** (136 non-suppressed). Histograms count categories equally, *not workers*.
- Platform activity logs, organization surveys and 2025/2026 Pew chatbot questions must not be combined into a common adoption time series with RPS / Gallup.

## Specific source uses (13 resources; not 13 independent surveys)

| # | Original verified URL | Exact contribution in updated site | Location | Assessment |
|---|---|---|---|---|
| 01 | https://sites.google.com/view/covid-rps/data | Official occupational and task estimates; 75-row SOC-minor quiz; 22 major, 136 broad, 682 detailed-task figures; disclosure and denominator definitions | Figures 4–9; Quiz; methodology | Primary dataset. |
| 02 | https://www.stlouisfed.org/on-the-economy/2026/sep/what-work-does-generative-ai-do | RPS 33% to 45% 2024–2026 two-point increase; RPS activity questionnaire explanation; interpretation of numerator/denominator and suppression | Figure 1; Quiz; Figure 7 | **Same underlying survey as 01**, but a separately authored methodological and findings report. Do not claim independent sample. |
| 03 | https://www.gallup.com/699797/indicator-artificial-intelligence.aspx | August 2026 use frequency 16% daily / 32% at least a few times weekly / 53% a few times yearly; 44% tech, 29% finance and 24% professional services daily | Figures 2–3 | Primary reporting of Gallup workforce survey. |
| 04 | https://www.census.gov/library/stories/2026/08/ai-use-at-work.html | 31% 1–2 hours saved; 10% no time saved; 4% extra time among AI-at-work prior-week users; question and survey scope | Figure 10 | Primary federal survey report; broader AI definition. |
| 05 | https://www.pewresearch.org/short-reads/2025/10/06/about-1-in-5-us-workers-now-use-ai-in-their-job-up-since-last-year/ | September 2025 21% reporting at least some work done with AI vs 16% roughly year earlier; measures **work done with AI**, not RPS's adoption question | Chapter 1 context | Independent 2025 worker survey, not used as graph point in RPS series. |
| 06 | https://www.pewresearch.org/internet/2025/02/25/workers-experience-with-ai-chatbots-in-their-jobs/ | In 2025 workplace study, 55% workers rarely/never used AI chatbots and 29% had not heard about workplace chatbot usage | Chapter 6 context | Separate chatbot measure of worker experience. |
| 07 | https://www.pewresearch.org/internet/2026/06/17/americans-and-ai-2026-chatbots-smart-devices-and-views-on-impact/ | 38% of employed adults in Feb 2026 report **ever** using AI chatbots for tasks at work | Chapter 1 context | Different period and technology/question scope from 05. |
| 08 | https://www.anthropic.com/research/economic-index-primitives | Claude.ai/API conversation-based task complexity and autonomy classification; explains why platform interactions cannot yield U.S. worker percentages | Chapter 5 context | Platform-use methodology, not national survey. |
| 09 | https://openai.com/signals/data/ | Individual ChatGPT messages grouped by topic and work/personal intent; excludes enterprise and Codex usage; cannot stand for all worker adoption | Chapter 5 context | Platform-use data with explicit product exclusions. |
| 10 | https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-2025 | Nearly two-thirds of survey respondents report their organizations have **not yet** scaled AI enterprise-wide; distinguishes organization roll-out from personal use | Chapter 3 context | Organization survey, not workforce adoption rate. |
| 11 | https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization | 2026 survey of 20,000 **AI-using workers** across 10 countries; a pre-selected sample cannot establish how common AI is among all US employees | Chapter 3 context | Context on workflow/user selection, not US-population prevalence. |
| 12 | https://www.oecd.org/en/about/projects/aisurveysofemployersandworkers.html | Worker-versus-employer survey design, selected-country/sectors 2022 survey and 2026 expansion; cross-country methodology only | Chapter 6 context | Multi-country survey context, not RPS U.S. estimate. |
| 13 | https://budgetlab.yale.edu/research/what-we-do-and-dont-know-about-how-ai-affecting-labor-market | No clear employment/wage effects identified in the specific current study and method; exposure, adoption and job loss are distinct outcomes | Chapter 4 caution | Distinct labor market research, not worker-use survey. |

### Interpretation of source-count requirement

The site **contains 13 identifiable linked sources and each is linked from a substantive paragraph or a figure**. Still, sources 01 and 02 rely on the same RPS samples; 05–07 are separate Pew analyses with potentially related American Trends Panel samples. **Whether these count as 12 independent works is an instructor judgment.** The work should not describe them as 13 independent nationally representative studies. Materially different contributions are now spelled out next to every citation and in the source list.

## Ten figures: unique research purpose

| Figure | Visual encoding | What is established (and what is not) |
|---|---|---|
| 1 | Slope: two endpoints | Work genAI adoption +12 pp between Aug 2024 and May 2026; not a continuous annual series. |
| 2 | Nested shares | Three *overlapping* Gallup AI-frequency thresholds; do not add. |
| 3 | Lollipops | Three specifically published Gallup industry *daily* rates; not a complete sector league table. |
| 4 | Cleveland dot | Range across 22 SOC **major** groups: 72.8% vs 13.4%, 59.4 percentage points apart. |
| 5 | Extreme values | High/low among 75 SOC **minor** groups; selective tails, not general population summary. |
| 6 | Histogram | Mode bin 40 to under 50% (28 of 136) among SOC **broad** non-suppressed *categories*, not proportion of workers. |
| 7 | Rank bars | Individual detailed task adoption conditional on *performing that task*, not all employed adults. |
| 8 | Cumulative distribution | 519 / 682 valid detailed activities below 30%; 608 / 682 below 40%; not percentages of workers. |
| 9 | Tile matrix | Weighted adoption for 9 broad work activities, *different aggregation* from Fig. 7/8. |
| 10 | Hundred-dot | Census respondents' subjective time-saving estimates among prior-week workplace AI users, not a causal efficiency gain. |

## Edits to narrative beyond chart captions

- Changed rhetorical claims about **why** AI adoption varies to descriptive comparisons and carefully qualified cross-survey explanations.
- Added three-industry coverage limitation before occupational comparison; sectors and occupations are distinct taxonomies and derived from different studies.
- Explicitly distinguished SOC major, minor and broad groupings and count-of-category distributions.
- Described RPS task-specific denominator (performers of the named task).
- Expanded contextual paragraphs on Pew, Microsoft, McKinsey, OECD, Anthropic, OpenAI, Yale with factual contributions rather than generic names.
- Added separate methodology text in References and made it explicit sources 01/02 are not independent primary surveys.

## Remaining limits

- Counts and values taken from the existing 2026-11-30 data exports and directly checked on source sites. This round changes **explanatory text and mapping**, not chart images or underlying data.
- Gallup chart remains a three-industry sample; do not describe it as ranking all 10 industries.
- Detailed records close to the n=20 suppression threshold are retained only as published point estimates; no confidence intervals were inferred.
- At least twelve **linked** relevant resource pages is established. Full formal citation counts and distinctness are determined by the instructor.

