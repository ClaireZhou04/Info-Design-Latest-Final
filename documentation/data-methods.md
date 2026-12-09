# Data and methods

[Browser data](../data/surveys.js) contains the values used by the site. Its snapshots preserve each source’s published period. The introduction is Xinyao Zhou’s personal account. The charts use U.S. survey data.

## Workplace GenAI adoption

[FRED · RPS workplace adoption series](https://fred.stlouisfed.org/series/RPSGENAIUSAGESHAREWORK) · [Source CSV](https://fred.stlouisfed.org/graph/fredgraph.csv?id=RPSGENAIUSAGESHAREWORK)

The series covers nine quarters from Q3 2024 through Q3 2026. Each entry records the quarter’s first date and the percentage of employed U.S. adults ages 18–64 who report using GenAI for work. The estimates are not seasonally adjusted. The line uses the published precision and a zero baseline. Point labels round to one decimal.

## Occupations

[RPS · Occupation adoption workbook](https://docs.google.com/spreadsheets/d/1_JfNtZVoBi5W_jHEJ1UOs2rhHYRtLXGM/edit) · [2018 SOC classification](https://www.bls.gov/soc/2018/major_groups.htm)

The quiz and beeswarm use the 75 published SOC minor-group estimates pooled across August and November 2025 and February and May 2026. Records use the exact workbook `soc_code` and `soc_name`. The `adoption_rate` is the survey-weighted proportion of U.S. workers in the relevant group who report using GenAI for work. The `number_observations` field counts unweighted respondent observations. Groups with fewer than 20 observations are suppressed. Unpublished estimates are omitted, and both views flag displayed estimates with fewer than 50 observations.

The quiz compares the guess with the full-precision rate before rounding the percentage-point difference. A partially filled figure is illustrative. The beeswarm places every point at its source rate on a 0–100% vertical axis. Horizontal position separates dots. Dot sizes are uniform, and no employment estimates enter the calculation. The SOC major-group filter uses the first two digits of the minor-group code. The legend uses these editorial color groups:

| Display group | SOC major codes |
| --- | --- |
| Business, office & sales | 11, 13, 41, 43 |
| Science, technology & education | 15, 17, 19, 25 |
| Health, services & creative work | 21, 23, 27, 29, 31, 33, 35, 37, 39 |
| Trades, production & transport | 45, 47, 49, 51, 53 |

## Workplace AI frequency

[Gallup · AI Indicator and survey methods](https://www.gallup.com/699797/indicator-artificial-intelligence.aspx) · [Industry workbook](https://www.gallup.com/file/education/715805/AI-Use-Trends-by-Industry.xlsx)

The August 2026 survey covers U.S. employees age 18 and older working full- or part-time for organizations. Each record contains the group name and three cumulative percentages in `thresholds`: daily (D), a few times a week or more (W), and a few times a year or more (Y). Gallup publishes the national result separately from the industry results.

The treemap transforms the thresholds into four exclusive shares: **D**, **W − D**, **Y − W**, and **100 − Y**. The national inputs of 16%, 32%, and 53% yield 16%, 16%, 21%, and 47%. The final group represents employees below the yearly threshold. Each column occupies the combined area of its two categories. Each rectangle takes its category’s fraction of that column’s height.

## Work activities

[RPS · Work-activity adoption workbook](https://docs.google.com/spreadsheets/d/17OI5xRALkN4lDZ1fHw2R9xPJUdDgWyFU/edit) · [Study and questionnaire methods](https://www.stlouisfed.org/on-the-economy/2026/sep/what-work-does-generative-ai-do)

The nine broad work activities (BWA) and 682 published detailed work activities (DWA) use the same four waves as the occupational data. Records store the O*NET identifiers `bwaid` and `dwaid`, their titles, `adoption_rate` and `number_observations`. Each detailed activity maps to the broad category identified by its code prefix. The weighted rate gives the share of performed activity observations for which respondents reported using GenAI. The count gives unweighted activity observations. A respondent can contribute multiple records to a category. Rates suppressed below 20 observations are excluded, and the site flags displayed detailed estimates below 50 observations for caution.

The rose chart uses the published broad-category rates from the BWA sheet. Each sector spans 40° and starts at the same center. The sector radius is proportional to the square root of its adoption rate, making sector area proportional to that rate. Reference rings use the same radius scale.

## Reported time savings

[U.S. Census Bureau · March 2026 HTOPS report](https://www.census.gov/library/stories/2026/08/ai-use-at-work.html)

The survey asked U.S. workers who used AI at work in the previous week how much longer their work would have taken without it. Each entry contains a response label and the rounded respondent percentage from the September 24 revision. The chart uses all six categories. Bar widths represent respondent shares. The open-ended category precludes computing an average from these grouped responses.

## Comparing the surveys

RPS measures generative AI. Gallup and Census use broader AI definitions. Their questions, populations, periods and denominators differ. The site describes reported adoption, frequency, use within activities and estimated time saved. These measures do not establish time spent using AI, shares of work automated, productivity effects, or job replacement risk.
