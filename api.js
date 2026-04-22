// EPL Predictor — Live Standings API (ESPN public API)
// No API key required. Open CORS. Fetches with 60-minute localStorage caching.

const ESPN_URL = "https://site.api.espn.com/apis/v2/sports/soccer/eng.1/standings";
const CACHE_KEY = "epl_standings";
const CACHE_TIMESTAMP_KEY = "epl_standings_ts";
const CACHE_TTL_MS = 60 * 60 * 1000; // 60 minutes

// ── Team name normalisation ────────────────────────────────────────────────
// Maps ESPN display names → short names used in predictions.js
const TEAM_NAME_MAP = {
  "Arsenal":                    "Arsenal",
  "Aston Villa":                "Aston Villa",
  "Bournemouth":                "Bournemouth",
  "Brentford":                  "Brentford",
  "Brighton and Hove Albion":   "Brighton",
  "Brighton & Hove Albion":     "Brighton",
  "Burnley":                    "Burnley",
  "Chelsea":                    "Chelsea",
  "Crystal Palace":             "Crystal Palace",
  "Everton":                    "Everton",
  "Fulham":                     "Fulham",
  "Leeds United":               "Leeds",
  "Liverpool":                  "Liverpool",
  "Manchester City":            "Man City",
  "Manchester United":          "Man United",
  "Newcastle United":           "Newcastle",
  "Nottingham Forest":          "Nottingham Forest",
  "Sunderland":                 "Sunderland",
  "Tottenham Hotspur":          "Tottenham",
  "West Ham United":            "West Ham",
  "Wolverhampton Wanderers":    "Wolves",
};

function normaliseTeamName(apiName) {
  return TEAM_NAME_MAP[apiName] || apiName;
}

/**
 * Fetch live Premier League standings from ESPN.
 * Returns a sorted array of team short names (index 0 = 1st place).
 * Uses localStorage cache; only calls API if cache is stale or missing.
 *
 * @returns {Promise<{ table: string[], matchday: number|null, fromCache: boolean }>}
 */
async function fetchLiveStandings(_apiKey) {
  // ── Check cache ────────────────────────────────────────────────────────────
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    const ts = parseInt(localStorage.getItem(CACHE_TIMESTAMP_KEY) || "0", 10);
    if (cached && Date.now() - ts < CACHE_TTL_MS) {
      const data = JSON.parse(cached);
      return { ...data, fromCache: true };
    }
  } catch (_) {}

  // ── Fetch fresh data ───────────────────────────────────────────────────────
  const response = await fetch(ESPN_URL);

  if (!response.ok) {
    throw new Error(`API error ${response.status}: ${response.statusText}`);
  }

  const json = await response.json();

  // Log full response so we can inspect the structure in DevTools console
  console.log("ESPN API raw response:", JSON.stringify(json).slice(0, 2000));

  // ESPN may nest standings under children[] or directly under standings
  let entries =
    json?.standings?.entries ||
    json?.children?.[0]?.standings?.entries ||
    json?.children?.[0]?.children?.[0]?.standings?.entries ||
    null;

  if (!Array.isArray(entries) || entries.length === 0) {
    console.error("Full ESPN response:", json);
    throw new Error("Unexpected response from ESPN API — check console for details.");
  }

  // Sort by rank stat to be safe
  const sorted = [...entries].sort((a, b) => {
    const rankA = a.stats?.find(s => s.name === "rank")?.value ?? 99;
    const rankB = b.stats?.find(s => s.name === "rank")?.value ?? 99;
    return rankA - rankB;
  });

  const table = sorted.map(entry => normaliseTeamName(entry.team?.displayName || ""));

  const payload = { table, matchday: null };

  // ── Write to cache ─────────────────────────────────────────────────────────
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
    localStorage.setItem(CACHE_TIMESTAMP_KEY, String(Date.now()));
  } catch (_) {}

  return { ...payload, fromCache: false };
}

/**
 * Force-clear the standings cache and re-fetch.
 */
async function refreshStandings(apiKey) {
  try {
    localStorage.removeItem(CACHE_KEY);
    localStorage.removeItem(CACHE_TIMESTAMP_KEY);
  } catch (_) {}
  return fetchLiveStandings(apiKey);
}

/**
 * Return a human-readable string showing when the cache was last updated.
 */
function cacheAge() {
  try {
    const ts = parseInt(localStorage.getItem(CACHE_TIMESTAMP_KEY) || "0", 10);
    if (!ts) return null;
    const mins = Math.floor((Date.now() - ts) / 60000);
    if (mins < 1) return "just now";
    if (mins === 1) return "1 minute ago";
    if (mins < 60) return `${mins} minutes ago`;
    const hrs = Math.floor(mins / 60);
    return hrs === 1 ? "1 hour ago" : `${hrs} hours ago`;
  } catch (_) {
    return null;
  }
}
