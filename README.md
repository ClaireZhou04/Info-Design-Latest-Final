# AI at Work

Xinyao Zhou · Information Design

How do people use AI at work? This site follows four measures: whether workers use AI, how often they use it, which activities they use it for, and how much time they estimate it saves.

In Gallup’s August 2026 survey, 70% of college and university employees reported using AI at work at least a few times a year, and 16% reported daily use. In the Real-Time Population Survey, estimated GenAI use was 30.0% for reasoning and decision-making activities and 9.6% for physical and manual activities. One overall adoption rate leaves out both frequency and the kind of work involved.

## Explore the site

1. **Quarterly trend** — Nine quarters of RPS workplace GenAI adoption and a table of exact values.
2. **Occupation quiz** — Pick a group using a searchable list or an accessory, make a prediction, then compare it with the survey estimate.
3. **Occupation beeswarm** — Explore 75 SOC minor groups with search, a major-group filter and a data table. The chart carries over the quiz selection.
4. **Workplace AI frequency** — Compare mutually exclusive frequency groups for all U.S. employees or one of ten industries in an area-based treemap.
5. **Work activities** — Open any of nine categories in the rose chart and search its detailed activities.
6. **Estimated time savings** — See how prior-week AI users answered a question about how long their work would have taken without AI.

## Run locally

Open `index.html` directly, or run this command in the project directory and visit <http://localhost:8000/>.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

The site uses HTML, CSS, SVG and vanilla JavaScript. All required assets are local and use relative paths. There is no build step.

**GitHub Pages:** [AI at Work](https://clairezhou04.github.io/Info-Design-Latest-Final/)

## Data and methods

[`data/surveys.js`](data/surveys.js) contains the data used by the browser. See [Data and methods](documentation/data-methods.md) for original sources, survey populations, field definitions and chart calculations.

## Making the site

Xinyao Zhou framed the research question, supplied the personal account and conclusion, and directed the visual design. Codex helped prototype the visuals, implement the site and refine explanatory copy. Data checks compared the plotted RPS estimates with the published workbooks, the quarterly series with FRED, the frequency thresholds with Gallup’s tables, and the time-saving shares with the Census report.
