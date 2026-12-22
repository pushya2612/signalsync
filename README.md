# SignalSync
RFID-Based Smart Ambulance Detection and Traffic Management System.
Fusion Project by Pushya M. *Every Second Matters. Every Life Counts.*

## Run
Open `index.html` in a browser (internet needed to load React and fonts).
No installation or build step.

## Structure
- `js/simulation.js` traffic logic
- `js/components.js` junction, cards, workflow
- `js/pages.js` the eight pages
- `js/app.js` navigation and footer
- `css/styles.css` design

## Deploy
**GitHub Pages:** create a repository, then run

    git init
    git add .
    git commit -m "SignalSync website"
    git branch -M main
    git remote add origin https://github.com/<username>/SignalSync.git
    git push -u origin main

Then open Settings > Pages, choose *Deploy from a branch*, `main`, `/ (root)`.

**Vercel / Netlify:** import the repository. Leave the build command empty and use the root folder.

## Note
The simulation is a software demonstration of the proposed system. Normal green is 8 s, yellow 3 s, all-red 2 s, emergency green 20 s.
