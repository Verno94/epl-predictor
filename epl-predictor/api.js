// EPL Predictor — Live Standings API (football-data.org)
// Fetches current Premier League table with 60-minute localStorage caching.

const API_BASE = "https://api.football-data.org/v4";
const COMPETITION = "PL"; // Premier League
const CACHE_KEY = "epl_standings";
const CACHE_TIMESTAMP_KEY = "epl_standings_ts";
const CACHE_TTL_MS = 60 * 60 * 1000; // 60 minutes

// ── Team name normalisation ────────────────────────────────────────────────
// Maps football-data.org names → short names used in predictions.js
const TEAM_NAME_MAP = {
  "Arsenal FC":                "Arsenal",
  "Aston Villa FC":            "Aston Villa",
  "AFC Bournemouth":           "Bournemouth",
  "Brentford FC":              "Brentford",
  "Brighton & Hove Albion FC": "Brighton",
  "Burnley FC":                "Burnley",
  "Chelsea FC":                "Chelsea",
  "Crystal Palace FC":         "Crystal Palace",
  "Everton FC":                "Everton",
  "Fulham FC":                 "Fulham",
  "Leeds United FC":           "Leeds",
  "Liverpool FC":              "Liverpool",
  "Manchester City FC":        "Man City",
  "Manchester United FC":      "Man United",
  "Newcastle United FC":       "Newcastle",
  "Nottingham Forest FC":      "Nottingham Forest",
  "Sunderland AFC":            "Sunderland",
  "Tottenham Hotspur FC":      "Tottenham",
  "West Ham United FC":        "West Ham",
  "Wolverhampton Wanderers FC":"Wolves",
};

function normaliseTeamName(apiName) {
  return TEAM_NAME_MAP[apiName] || apiName;
}

/**
 * Fetch live Premier League standings.
 * Returns a sorted array of team short names (index 0 = 1st place).
 * Uses localStorage cache; only calls API if cache is stale or missing.
 *
 * @param {string} apiKey - football-data.org API key
 * @returns {Promise<{ table: string[], matchday: number, season: string, fromCache: boolean }>}
 */
async function fetchLiveStandings(apiKey) {
  // ── Check cache ────────────────────────────────────────────────────────────
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    const ts = parseInt(localStorage.getItem(CACHE_TIMESTAMP_KEY) || "0", 10);
    if (cached && Date.now() - ts < CACHE_TTL_MS) {
      const data = JSON.parse(cached);
      return { ...data, fromCache: true };
    }
  } catch (_) {
    // localStorage unavailable — proceed with fresh fetch
  }

  // ── Fetch fresh data ────────────────────────────────────────────────────────
  const url = `${API_BASE}/competitions/${COMPETITION}/standings`;
  const response = await fetch(url, {
    headers: { "X-Auth-Token": apiKey },
  });

  if (!response.ok) {
    throw new Error(`API error ${response.status}: ${response.statusText}`);
  }

  const json = await response.json();

  // football-data.org returns standings as an array of standing types.
  // We want type "TOTAL" (overall table).
  const totalStanding = json.standings.find((s) => s.type === "TOTAL");
  if (!totalStanding) throw new Error("Could not find TOTAL standings in API response.");

  // Sort by position (should already be sorted, but be safe)
  const sortedTable = [...totalStanding.table].sort((a, b) => a.position - b.position);

  const table = sortedTable.map((row) => normaliseTeamName(row.team.name));
  const matchday = json.season?.currentMatchday ?? null;
  const seasonLabel = json.season
    ? `${json.season.startDate?.slice(0, 4)}/${json.season.endDate?.slice(2, 4)}`
    : "";

  const payload = { table, matchday, seasonLabel };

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
