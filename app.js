// EPL Predictor — App Orchestration
// Detects which page is active and initialises the correct view.

// ── Config ────────────────────────────────────────────────────────────────
// Replace with your football-data.org free API key
// Get one free at: https://www.football-data.org/client/register
const API_KEY = "0e48d6b320ed481b83f1c1f356625d05";

// Your own name as it appears in PREDICTIONS (shows "(you)" label in leaderboard)
const MY_NAME = "VERNON";

// ── Helpers ───────────────────────────────────────────────────────────────
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function initials(name) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

// ── Leaderboard Page (index.html) ─────────────────────────────────────────
async function initLeaderboard() {
  const loadingEl  = document.getElementById("loading");
  const errorEl    = document.getElementById("error");
  const contentEl  = document.getElementById("content");
  const refreshBtn = document.getElementById("refresh-btn");
  const cacheLabel = document.getElementById("cache-label");
  const matchdayEl = document.getElementById("matchday-label");

  async function load(forceRefresh = false) {
    loadingEl.hidden  = false;
    errorEl.hidden    = true;
    contentEl.hidden  = true;
    if (refreshBtn) refreshBtn.classList.add("loading");

    try {
      const { table, matchday, fromCache } = forceRefresh
        ? await refreshStandings(API_KEY)
        : await fetchLiveStandings(API_KEY);

      const results = calculateAllScores(PREDICTIONS, table, SEASON_AWARDS);
      renderLeaderboard(results, table);

      if (matchdayEl && matchday) matchdayEl.textContent = `Matchday ${matchday}`;
      if (cacheLabel) {
        const age = cacheAge();
        cacheLabel.textContent = age ? `Updated ${age}` : fromCache ? "Cached" : "Live";
      }

      loadingEl.hidden  = true;
      contentEl.hidden  = false;
    } catch (err) {
      loadingEl.hidden = true;
      errorEl.hidden   = false;
      const msgEl = errorEl.querySelector(".error-msg");
      if (msgEl) msgEl.textContent = err.message;
    } finally {
      if (refreshBtn) refreshBtn.classList.remove("loading");
    }
  }

  if (refreshBtn) refreshBtn.addEventListener("click", () => load(true));
  const retryBtn = document.getElementById("retry-btn");
  if (retryBtn) retryBtn.addEventListener("click", () => load(false));

  await load();
}

function renderLeaderboard(results, liveTable) {
  const tbody = document.getElementById("lb-tbody");
  if (!tbody) return;

  const maxScore = results[0]?.totalScore || 1;
  tbody.innerHTML = "";

  results.forEach((r, idx) => {
    const rank = idx + 1;
    let rankDisplay;
    if (rank === 1) rankDisplay = '<span class="rank-medal">🥇</span>';
    else if (rank === 2) rankDisplay = '<span class="rank-medal">🥈</span>';
    else if (rank === 3) rankDisplay = '<span class="rank-medal">🥉</span>';
    else rankDisplay = rank;

    const isMe = r.name === MY_NAME;
    const pct = Math.round((r.totalScore / (r.maxPossible || 1)) * 100);
    const barPct = Math.round((r.totalScore / maxScore) * 100);

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="rank-cell">${rankDisplay}</td>
      <td class="name-cell${isMe ? " you" : ""}">${r.name}</td>
      <td class="score-cell">${r.totalScore}</td>
      <td class="max-cell right">${r.maxPossible}</td>
      <td class="score-bar-wrap">
        <div class="score-bar">
          <div class="score-bar-fill" style="width:${barPct}%"></div>
        </div>
      </td>
    `;
    tr.addEventListener("click", () => {
      window.location.href = `player.html?name=${encodeURIComponent(r.name)}`;
    });
    tbody.appendChild(tr);
  });
}

// ── Player Page (player.html) ─────────────────────────────────────────────
async function initPlayerPage() {
  const name = getParam("name");
  if (!name || !PREDICTIONS[name]) {
    document.getElementById("loading").hidden = true;
    document.getElementById("error").hidden = false;
    const msgEl = document.querySelector(".error-msg");
    if (msgEl) msgEl.textContent = `No participant found: "${name}"`;
    return;
  }

  const loadingEl  = document.getElementById("loading");
  const errorEl    = document.getElementById("error");
  const contentEl  = document.getElementById("content");
  const refreshBtn = document.getElementById("refresh-btn");
  const cacheLabel = document.getElementById("cache-label");
  const matchdayEl = document.getElementById("matchday-label");

  async function load(forceRefresh = false) {
    loadingEl.hidden  = false;
    errorEl.hidden    = true;
    contentEl.hidden  = true;
    if (refreshBtn) refreshBtn.classList.add("loading");

    try {
      const { table, matchday, fromCache } = forceRefresh
        ? await refreshStandings(API_KEY)
        : await fetchLiveStandings(API_KEY);

      const allResults = calculateAllScores(PREDICTIONS, table, SEASON_AWARDS);
      const myResult = allResults.find((r) => r.name === name);
      const rank = allResults.findIndex((r) => r.name === name) + 1;

      renderPlayerPage(name, myResult, rank, allResults.length, table);

      if (matchdayEl && matchday) matchdayEl.textContent = `Matchday ${matchday}`;
      if (cacheLabel) {
        const age = cacheAge();
        cacheLabel.textContent = age ? `Updated ${age}` : fromCache ? "Cached" : "Live";
      }

      loadingEl.hidden  = true;
      contentEl.hidden  = false;
    } catch (err) {
      loadingEl.hidden = true;
      errorEl.hidden   = false;
      const msgEl = errorEl.querySelector(".error-msg");
      if (msgEl) msgEl.textContent = err.message;
    } finally {
      if (refreshBtn) refreshBtn.classList.remove("loading");
    }
  }

  if (refreshBtn) refreshBtn.addEventListener("click", () => load(true));
  const retryBtn = document.getElementById("retry-btn");
  if (retryBtn) retryBtn.addEventListener("click", () => load(false));

  await load();
}

function renderPlayerPage(name, result, rank, total, liveTable) {
  // Header
  const avatarEl = document.getElementById("player-avatar");
  const nameEl   = document.getElementById("player-name");
  const rankEl   = document.getElementById("player-rank");
  const scoreEl  = document.getElementById("player-score");
  const maxEl    = document.getElementById("player-max");

  if (avatarEl) avatarEl.textContent = initials(name);
  if (nameEl)   nameEl.textContent   = name;
  if (rankEl)   rankEl.textContent   = `${rank} of ${total}`;
  if (scoreEl)  scoreEl.textContent  = result.totalScore;
  if (maxEl)    maxEl.textContent    = `/ ${result.maxPossible} possible`;

  // Table breakdown (first 20 items in breakdown are table positions)
  const tbody = document.getElementById("breakdown-tbody");
  if (!tbody) return;
  tbody.innerHTML = "";

  const tableBreakdown = result.breakdown.slice(0, 20);
  const prediction = PREDICTIONS[name];

  tableBreakdown.forEach((row, i) => {
    const pos = i + 1;
    const isTopHalf   = pos <= 10;
    const isDouble    =
      (isTopHalf  && prediction.doubleTop10   === row.predictedTeam) ||
      (!isTopHalf && prediction.doubleBottom10 === row.predictedTeam);

    const rowClass =
      row.status === "double"  ? "row-double"  :
      row.status === "correct" ? "row-correct" :
      row.status === "one-off" ? "row-one-off" : "row-miss";

    const badgeClass =
      row.status === "double"  ? "badge-double"  :
      row.status === "correct" ? "badge-correct" :
      row.status === "one-off" ? "badge-one-off" : "badge-miss";

    const badgeLabel =
      row.status === "double"  ? "2×" :
      row.status === "correct" ? "✓"  :
      row.status === "one-off" ? "±1" : "—";

    const doubleTag = isDouble ? '<span class="double-marker">2×</span>' : "";
    const actualTeam = liveTable[i] || "—";

    const tr = document.createElement("tr");
    tr.className = rowClass;
    tr.innerHTML = `
      <td style="color:var(--grey-400);font-size:0.8rem;width:32px">${pos}</td>
      <td>${row.predictedTeam}${doubleTag}</td>
      <td>${actualTeam}</td>
      <td><span class="status-badge ${badgeClass}">${badgeLabel}</span></td>
      <td class="pts-cell">${row.points > 0 ? "+" + row.points : "—"}</td>
    `;
    tbody.appendChild(tr);
  });

  // Awards
  const awardsBody = document.getElementById("awards-tbody");
  if (!awardsBody) return;
  awardsBody.innerHTML = "";

  const awardsBreakdown = result.breakdown.slice(20);
  awardsBreakdown.forEach((row) => {
    const rowClass = row.status === "correct" ? "row-correct" : row.status === "pending" ? "row-pending" : "row-miss";
    const badgeClass = row.status === "correct" ? "badge-correct" : row.status === "pending" ? "badge-pending" : "badge-miss";
    const badgeLabel = row.status === "correct" ? "✓" : row.status === "pending" ? "TBD" : "—";
    const tr = document.createElement("tr");
    tr.className = rowClass;
    tr.innerHTML = `
      <td>${row.category}</td>
      <td>${row.predicted}</td>
      <td>${row.actual}</td>
      <td><span class="status-badge ${badgeClass}">${badgeLabel}</span></td>
      <td class="pts-cell">${row.points > 0 ? "+" + row.points : "—"}</td>
    `;
    awardsBody.appendChild(tr);
  });
}

// ── Boot ──────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("lb-tbody")) {
    initLeaderboard();
  } else if (document.getElementById("breakdown-tbody")) {
    initPlayerPage();
  }
});
