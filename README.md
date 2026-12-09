# AI at Work

Xinyao Zhou · Information Design

A static, English-language website about how U.S. workers use AI. The page moves from a personal introduction through adoption over time, an occupation prediction, industry frequency, activity-level adoption, and reported time savings.

## Local preview

Open `index.html` directly in a browser. You can also run `python -m http.server 8000` from the project folder and visit <http://localhost:8000/>. The project uses HTML, CSS, SVG, and classic JavaScript. Local assets use relative URLs, so the same files work under a GitHub Pages project subpath. No build step or live data request is needed.

## Project files

- `index.html` holds the narrative, methods and chart containers. `style.css` holds the layout and responsive presentation. `botanical.svg` is the decorative illustration.
- `site.js` renders the chart geometry, data tables and interactions. `data/surveys.js` is the browser snapshot of the source values. The existing occupation and Gallup CSVs are retained as reference exports.
- [Current source audit](documentation/Source_Claim_Audit_Final.md) documents exact inputs and transformations.
- [Archived source audit](documentation/Source_Claim_Audit_Archive.md) describes the previous site and its figure counts. The former page remains in Git history on the original branch. The PNG under `charts/` is a legacy reference and is not part of the redesign.

## Course requirements to confirm

The archived audit refers to at least seven figures and twelve sources. The repository contains no assignment sheet that confirms those are the current requirements. The redesign has five visuals across five numbered chapters, counting the occupation pictogram as one visual, and seven primary resource links in Sources and methods. Several links share a survey program. If the earlier minimums still apply, confirm with the instructor how the interactive pictogram and distinct publications in the same survey program count, and whether the required structure permits adding figures and sources.
