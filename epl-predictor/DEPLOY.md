# EPL Predictor 2025/26 — Deployment Guide

## Step 1 — Get a free football API key

1. Go to https://www.football-data.org/client/register
2. Register with your email (free, instant)
3. Check your email for your API key (looks like `abc123def456...`)

## Step 2 — Add your API key to the app

Open `app.js` and replace line 5:

```js
// Before:
const API_KEY = "YOUR_API_KEY_HERE";

// After (example):
const API_KEY = "a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4";
```

## Step 3 — Create a GitHub repository

1. Go to https://github.com/new
2. Repository name: `epl-predictor` (or anything you like)
3. Set to **Public** (required for free GitHub Pages hosting)
4. Click **Create repository**

## Step 4 — Upload the files

### Option A — Drag and drop (easiest)

1. Open your new GitHub repo in the browser
2. Drag the entire `epl-predictor` folder contents into the browser window
3. Commit the changes

### Option B — Git command line

```bash
cd path/to/epl-predictor
git init
git add .
git commit -m "Initial EPL Predictor app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/epl-predictor.git
git push -u origin main
```

## Step 5 — Enable GitHub Pages

1. In your GitHub repo, click **Settings** (top nav)
2. Click **Pages** (left sidebar)
3. Under **Source**, select: **Deploy from a branch**
4. Branch: `main` | Folder: `/ (root)`
5. Click **Save**
6. Wait ~1 minute, then your site is live at:
   `https://YOUR_USERNAME.github.io/epl-predictor/`

## Step 6 — Share the link!

Drop the URL into your WhatsApp/Messenger group. Done.

---

## End of season — updating awards

When the Golden Boot and Player of the Season are confirmed, open `data/predictions.js`
and update the two lines at the bottom:

```js
const SEASON_AWARDS = {
  goldenBoot: "Haaland",     // ← add the winner's name
  playerOfSeason: "Palmer",  // ← add the winner's name
};
```

Then push the change to GitHub — the site updates automatically within 30 seconds.

---

## File structure

```
epl-predictor/
├── index.html          ← Leaderboard (main page)
├── player.html         ← Individual breakdown view
├── styles.css          ← All styling
├── app.js              ← Main orchestration
├── scoring.js          ← Scoring engine
├── api.js              ← Live EPL table fetch + caching
└── data/
    └── predictions.js  ← All 18 participants' predictions
```

## Updating live scores

The app automatically fetches live standings from football-data.org each time it loads.
Results are cached for 60 minutes to avoid rate limits. Use the **Refresh** button to
force an immediate update.
