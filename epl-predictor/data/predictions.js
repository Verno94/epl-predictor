// EPL 2025/26 Predictor — Participant Predictions
// Auto-extracted from spreadsheet and verified.
// table[0] = predicted position 1, table[19] = predicted position 20
// Doubles: exact position only — does not apply to 1-off scoring.

const PREDICTIONS = {
  JASPER: {
    table: ["Liverpool","Chelsea","Arsenal","Man City","Aston Villa","Man United","Tottenham","Newcastle","Brighton","Fulham","Crystal Palace","Bournemouth","Everton","Nottingham Forest","West Ham","Brentford","Leeds","Wolves","Sunderland","Burnley"],
    doubleTop10: "Liverpool",
    doubleBottom10: "Sunderland",
    goldenBoot: "Haaland",
    playerOfSeason: "Palmer",
  },
  LAING: {
    table: ["Liverpool","Arsenal","Chelsea","Man City","Man United","Aston Villa","Newcastle","Tottenham","Crystal Palace","Brighton","Fulham","West Ham","Everton","Nottingham Forest","Bournemouth","Leeds","Brentford","Wolves","Burnley","Sunderland"],
    doubleTop10: "Liverpool",
    doubleBottom10: "Sunderland",
    goldenBoot: "Haaland",
    playerOfSeason: "Saka",
  },
  GREENY: {
    table: ["Liverpool","Chelsea","Arsenal","Man City","Man United","Newcastle","Tottenham","Nottingham Forest","Aston Villa","Crystal Palace","Everton","West Ham","Brighton","Fulham","Bournemouth","Brentford","Leeds","Wolves","Burnley","Sunderland"],
    doubleTop10: "Chelsea",
    doubleBottom10: "Fulham",
    goldenBoot: "Haaland",
    playerOfSeason: "Palmer",
  },
  NUDGE: {
    table: ["Arsenal","Liverpool","Man City","Chelsea","Aston Villa","Tottenham","Newcastle","Everton","Brighton","Man United","Nottingham Forest","Crystal Palace","Bournemouth","Fulham","West Ham","Brentford","Leeds","Wolves","Burnley","Sunderland"],
    doubleTop10: "Brighton",
    doubleBottom10: "Leeds",
    goldenBoot: "Haaland",
    playerOfSeason: "Palmer",
  },
  "BRADLEY C": {
    table: ["Arsenal","Man City","Liverpool","Chelsea","Man United","Aston Villa","Tottenham","Newcastle","Nottingham Forest","Fulham","Brighton","Crystal Palace","West Ham","Bournemouth","Everton","Brentford","Leeds","Wolves","Burnley","Sunderland"],
    doubleTop10: "Arsenal",
    doubleBottom10: "Sunderland",
    goldenBoot: "Haaland",
    playerOfSeason: "Saka",
  },
  VERNON: {
    table: ["Liverpool","Arsenal","Man City","Man United","Chelsea","Aston Villa","Tottenham","Newcastle","Nottingham Forest","Brighton","Fulham","Crystal Palace","Wolves","Bournemouth","West Ham","Sunderland","Everton","Leeds","Brentford","Burnley"],
    doubleTop10: "Arsenal",
    doubleBottom10: "Brentford",
    goldenBoot: "Salah",
    playerOfSeason: "Odegaard",
  },
  PAGET: {
    table: ["Chelsea","Liverpool","Arsenal","Man City","Aston Villa","Man United","Tottenham","Newcastle","Brighton","Nottingham Forest","Crystal Palace","Fulham","Everton","Bournemouth","West Ham","Brentford","Sunderland","Wolves","Burnley","Leeds"],
    doubleTop10: "Aston Villa",
    doubleBottom10: "Leeds",
    goldenBoot: "Haaland",
    playerOfSeason: "Palmer",
  },
  "JAKE IH": {
    table: ["Man City","Liverpool","Arsenal","Man United","Chelsea","Newcastle","Aston Villa","Crystal Palace","Brighton","Nottingham Forest","Tottenham","Everton","Fulham","West Ham","Wolves","Leeds","Bournemouth","Brentford","Burnley","Sunderland"],
    doubleTop10: "Arsenal",
    doubleBottom10: "Everton",
    goldenBoot: "Haaland",
    playerOfSeason: "Rodri",
  },
  LUUK: {
    table: ["Liverpool","Man City","Chelsea","Arsenal","Newcastle","Aston Villa","Tottenham","Man United","Nottingham Forest","Crystal Palace","Brighton","Fulham","Everton","Bournemouth","West Ham","Wolves","Brentford","Sunderland","Burnley","Leeds"],
    doubleTop10: "Aston Villa",
    doubleBottom10: "West Ham",
    goldenBoot: "Haaland",
    playerOfSeason: "Palmer",
  },
  SNEDS: {
    table: ["Liverpool","Man City","Arsenal","Chelsea","Aston Villa","Tottenham","Newcastle","Man United","Crystal Palace","Brighton","Bournemouth","Nottingham Forest","West Ham","Brentford","Fulham","Everton","Wolves","Burnley","Leeds","Sunderland"],
    doubleTop10: "Man City",
    doubleBottom10: "Sunderland",
    goldenBoot: "Haaland",
    playerOfSeason: "Wirtz",
  },
  CORBIN: {
    table: ["Arsenal","Liverpool","Chelsea","Man City","Man United","Newcastle","Tottenham","Aston Villa","Fulham","Crystal Palace","Brighton","Everton","Nottingham Forest","West Ham","Bournemouth","Wolves","Sunderland","Brentford","Leeds","Burnley"],
    doubleTop10: "Chelsea",
    doubleBottom10: "Burnley",
    goldenBoot: "Haaland",
    playerOfSeason: "Saka",
  },
  OZIL: {
    table: ["Arsenal","Liverpool","Chelsea","Man City","Aston Villa","Man United","Tottenham","Newcastle","Brighton","Fulham","Crystal Palace","Nottingham Forest","Everton","Bournemouth","Brentford","West Ham","Burnley","Wolves","Leeds","Sunderland"],
    doubleTop10: "Liverpool",
    doubleBottom10: "Sunderland",
    goldenBoot: "Haaland",
    playerOfSeason: "Saka",
  },
  "JACK C": {
    table: ["Liverpool","Arsenal","Man City","Chelsea","Man United","Tottenham","Newcastle","Aston Villa","Brighton","Crystal Palace","West Ham","Everton","Wolves","Fulham","Nottingham Forest","Leeds","Brentford","Burnley","Sunderland","Bournemouth"],
    doubleTop10: "Liverpool",
    doubleBottom10: "Bournemouth",
    goldenBoot: "Haaland",
    playerOfSeason: "Saka",
  },
  MITCH: {
    table: ["Arsenal","Liverpool","Man City","Man United","Chelsea","Aston Villa","Newcastle","Nottingham Forest","Tottenham","Crystal Palace","Bournemouth","Brighton","Fulham","West Ham","Everton","Brentford","Leeds","Wolves","Sunderland","Burnley"],
    doubleTop10: "Man City",
    doubleBottom10: "Sunderland",
    goldenBoot: "Haaland",
    playerOfSeason: "Rice",
  },
  BRISTOW: {
    table: ["Arsenal","Liverpool","Man City","Chelsea","Newcastle","Tottenham","Aston Villa","Man United","Nottingham Forest","Crystal Palace","West Ham","Fulham","Sunderland","Brighton","Brentford","Everton","Bournemouth","Wolves","Leeds","Burnley"],
    doubleTop10: "Chelsea",
    doubleBottom10: "Burnley",
    goldenBoot: "Haaland",
    playerOfSeason: "Saka",
  },
  JESS: {
    table: ["Man City","Liverpool","Arsenal","Chelsea","Tottenham","Aston Villa","Nottingham Forest","Man United","Bournemouth","Newcastle","Fulham","Everton","Brighton","Crystal Palace","Brentford","Sunderland","West Ham","Leeds","Wolves","Burnley"],
    doubleTop10: "Arsenal",
    doubleBottom10: "Burnley",
    goldenBoot: "Haaland",
    playerOfSeason: "Haaland",
  },
  RUTH: {
    table: ["Man City","Arsenal","Liverpool","Chelsea","Newcastle","Nottingham Forest","Man United","Aston Villa","Tottenham","Brighton","Crystal Palace","Bournemouth","Everton","Fulham","Brentford","West Ham","Sunderland","Leeds","Burnley","Wolves"],
    doubleTop10: "Man City",
    doubleBottom10: "Bournemouth",
    goldenBoot: "Haaland",
    playerOfSeason: "Reijnders",
  },
  JORDAN: {
    table: ["Arsenal","Man City","Liverpool","Chelsea","Aston Villa","Man United","Tottenham","Newcastle","Nottingham Forest","Brighton","Bournemouth","Fulham","Everton","Crystal Palace","West Ham","Brentford","Sunderland","Wolves","Burnley","Leeds"],
    doubleTop10: "Arsenal",
    doubleBottom10: "Leeds",
    goldenBoot: "Haaland",
    playerOfSeason: "Rice",
  },
};

// Season awards — update these when winners are confirmed at end of season.
// Set to null while the season is in progress.
const SEASON_AWARDS = {
  goldenBoot: null,       // e.g. "Haaland" once confirmed
  playerOfSeason: null,   // e.g. "Palmer" once confirmed
};

// Export for Node.js testing
if (typeof module !== "undefined") {
  module.exports = { PREDICTIONS, SEASON_AWARDS };
}
