# StudyStack
Pick a target role, tick the skills you already have, and get a readiness score and a week-by-week study plan. Each skill comes with YouTube channel and playlist links.

**Run:** open `index.html` in a browser (no install, no internet needed).
**Tech:** HTML, CSS (Neubrutalism), vanilla JavaScript, localStorage.

## How it works
User acts -> state changes -> saved to localStorage -> screen redrawn (`render()` in `js/app.js`).
- `js/data.js` roles and skills (id, name, category, hours, links)
- `js/storage.js` save, load, reset
- `js/planner.js` readiness, missing skills, weekly plan
- `js/app.js` events and drawing

## Limitations
Data stays in one browser. No accounts. Skills and hours are team estimates. Links are not checked for being alive.
