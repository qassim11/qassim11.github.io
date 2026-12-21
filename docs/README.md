# Hydrogen network optimizer

A static web page that runs a hydrogen-network optimizer in the browser (a JavaScript port of `network_optimizer.py`).
Pick an H₂ demand and a product purity; the page finds the minimum-cost split between an S-I plant, a Cu-Cl plant,
a biomass plant and one SMR unit, and shows:

- the chosen split (KPIs, donut chart, results table, copy-table button)
- the SMR priority switch and its trade-off (ON: use the SMR as little as possible, then lowest cost; OFF: lowest cost only)
- a higher purity that costs less, when there is one
- up to three other splits that meet the same demand and purity but cost more

## Files

| File | What it does |
|---|---|
| `index.html` | Page layout |
| `css/styles.css` | Styling (light and dark theme) |
| `js/app.js` | Page logic: sliders, workers, charts, tables |
| `js/solver.js` | The optimizer; runs in Web Workers (and on the page as a fallback) |
| `pages/optimizer.html` | Standalone Hydrogen network optimizer tab |
| `pages/SI_runs_3D.html` | S-I 3D optimization-runs report |
| `pages/Cu_Cl_runs_3D.html` | Cu-Cl 3D optimization-runs report |
| `pages/Biomass_runs_3D.html` | Biomass 3D optimization-runs report |
| `js/SI_runs_3D.js` | S-I Plotly chart data and layout |
| `js/Cu_Cl_runs_3D.js` | Cu-Cl Plotly chart data and layout |
| `js/Biomass_runs_3D.js` | Biomass Plotly chart data and layout |
| `js/plotly.js` | Embedded Plotly visualization library |

No build step and no dependencies. Fonts load from Google Fonts; without them the page falls back to system fonts.

## Put it online with GitHub Pages

1. Push the repository folder, including `index.html`, `css/`, `js/`, and `pages/`.
2. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`, then **Save**.
3. After a minute the site is at `https://<your-user-name>.github.io/<repository-name>/`.

## Run it on your computer

Opening `index.html` directly works, but some browsers (Chrome, for one) do not start Web Workers from a file
(`file://`); the optimizer then runs on the page itself, which is slower. For full speed, serve the folder from it,
then open http://localhost:8000:

```bash
python3 -m http.server 8000
```
