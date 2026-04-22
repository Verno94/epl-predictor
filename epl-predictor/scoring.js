// EPL Predictor — Scoring Engine
// Pure functions — no DOM, no fetch, no side effects.
// Run calculateAllScores(liveTable) to get the full leaderboard.

/**
 * Calculate score for a single participant.
 *
 * @param {string} name - Participant name
 * @param {object} prediction - Prediction object from PREDICTIONS
 * @param {string[]} liveTable - Ordered array of team names (index 0 = position 1)
 * @param {object} awards - { goldenBoot: string|null, playerOfSeason: string|null }
 * @returns {{ name, totalScore, maxPossible, breakdown }}
 */
function calculateScore(name, prediction, liveTable, awards) {
  let totalScore = 0;
  let maxPossible = 0;
  const breakdown = [];

  // ── TABLE POSITIONS ────────────────────────────────────────────────────────
  for (let i = 0; i < 20; i++) {
    const predictedTeam = prediction.table[i];
    const actualTeam    = liveTable[i];
    const position      = i + 1; // 1-based
    const isTopHalf     = position <= 10;

    // Determine if this is the participant's double for this half
    const isDouble =
      (isTopHalf  && prediction.doubleTop10   === predictedTeam) ||
      (!isTopHalf && prediction.doubleBottom10 === predictedTeam);

    // Has this team's final position been confirmed in the live table?
    const teamConfirmed = liveTable.includes(predictedTeam);

    if (actualTeam === predictedTeam) {
      // ── Exact match ────────────────────────────────────────────────────────
      const pts = isDouble ? 10 : 5;
      totalScore += pts;
      maxPossible += pts; // already earned
      breakdown.push({
        position,
        predictedTeam,
        actualTeam,
        points: pts,
        status: isDouble ? "double" : "correct",
      });
    } else {
      // ── Check 1-place-off ──────────────────────────────────────────────────
      // Follow the predicted team to see where it actually landed
      const actualPositionOfPredicted = liveTable.indexOf(predictedTeam);
      const isOneOff =
        actualPositionOfPredicted !== -1 &&
        Math.abs(actualPositionOfPredicted - i) === 1;

      if (isOneOff) {
        // 2 pts — doubles do NOT apply to 1-off
        totalScore += 2;
        maxPossible += 2;
        breakdown.push({
          position,
          predictedTeam,
          actualTeam,
          points: 2,
          status: "one-off",
        });
      } else {
        // Miss — but still has max possible if the season isn't over
        // (we calculate max possible separately below)
        breakdown.push({
          position,
          predictedTeam,
          actualTeam,
          points: 0,
          status: "miss",
        });
      }
    }
  }

  // ── SEASON AWARDS ─────────────────────────────────────────────────────────
  // Golden Boot
  const gbPoints = awards.goldenBoot
    ? prediction.goldenBoot === awards.goldenBoot ? 5 : 0
    : 0;
  totalScore += gbPoints;
  breakdown.push({
    category: "Golden Boot",
    predicted: prediction.goldenBoot,
    actual: awards.goldenBoot || "TBD",
    points: gbPoints,
    status: awards.goldenBoot
      ? prediction.goldenBoot === awards.goldenBoot ? "correct" : "miss"
      : "pending",
  });

  // Player of the Season
  const potyPoints = awards.playerOfSeason
    ? prediction.playerOfSeason === awards.playerOfSeason ? 5 : 0
    : 0;
  totalScore += potyPoints;
  breakdown.push({
    category: "Player of the Season",
    predicted: prediction.playerOfSeason,
    actual: awards.playerOfSeason || "TBD",
    points: potyPoints,
    status: awards.playerOfSeason
      ? prediction.playerOfSeason === awards.playerOfSeason ? "correct" : "miss"
      : "pending",
  });

  // ── MAX POSSIBLE ──────────────────────────────────────────────────────────
  // Points already earned from the breakdown above (exact + 1-off)
  // + Best case for any positions still showing "miss" (5 pts each, or 10 if double)
  // + 5 each for awards not yet confirmed
  let earnedFromTable = 0;
  let maxFromTable = 0;
  for (let i = 0; i < 20; i++) {
    const row = breakdown[i];
    earnedFromTable += row.points;
    const position = i + 1;
    const isTopHalf = position <= 10;
    const isDouble =
      (isTopHalf  && prediction.doubleTop10   === prediction.table[i]) ||
      (!isTopHalf && prediction.doubleBottom10 === prediction.table[i]);
    const bestCase = isDouble ? 10 : 5;
    maxFromTable += row.status === "miss" ? bestCase : row.points;
  }

  const awardsPending = (!awards.goldenBoot ? 5 : gbPoints) + (!awards.playerOfSeason ? 5 : potyPoints);
  maxPossible = maxFromTable + (awards.goldenBoot ? gbPoints : 5) + (awards.playerOfSeason ? potyPoints : 5);

  return { name, totalScore, maxPossible, breakdown };
}

/**
 * Calculate scores for all participants and return a sorted leaderboard.
 *
 * @param {object} PREDICTIONS - All participant predictions
 * @param {string[]} liveTable - Current EPL standings (index 0 = position 1)
 * @param {object} awards - { goldenBoot, playerOfSeason }
 * @returns {Array} Sorted leaderboard (highest score first)
 */
function calculateAllScores(PREDICTIONS, liveTable, awards) {
  const results = Object.entries(PREDICTIONS).map(([name, prediction]) =>
    calculateScore(name, prediction, liveTable, awards)
  );

  // Sort by totalScore desc, then maxPossible desc as tiebreaker
  results.sort((a, b) =>
    b.totalScore - a.totalScore || b.maxPossible - a.maxPossible
  );

  return results;
}

// Export for Node.js (testing) and browser (via <script>)
if (typeof module !== "undefined") {
  module.exports = { calculateScore, calculateAllScores };
}
