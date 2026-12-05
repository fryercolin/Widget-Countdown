// Countdown widget for Übersicht
// One dot per day. Change a date, save, and the grid rescales automatically.

// ─────────────── EDIT YOUR COUNTDOWNS HERE ───────────────
const COUNTDOWNS = [
  {
    title: "GO Home",
    date: "2026-12-17T13:00",   // YYYY-MM-DDTHH:MM (24-hour, your local time)
    color: "navy",              // navy, forest, crimson, plum, ember, graphite
    start: "2026-11-29",     // optional: count days from this date instead of
                                // the day you entered the countdown
  },
  // Add more by copying the block above.
];

const POSITION = { top: 60, left: 40 }; // distance from the top-left of your screen, in pixels
// ──────────────────────────────────────────────────────────

const THEMES = {
  navy:     { bg: "#0A2E7D", dot: "#BFE3F7" },
  forest:   { bg: "#104A30", dot: "#B8EDCC" },
  crimson:  { bg: "#80141F", dot: "#FFCCCC" },
  plum:     { bg: "#4D1F6B", dot: "#E0CCFF" },
  ember:    { bg: "#994009", dot: "#FFDBAD" },
  graphite: { bg: "#24262B", dot: "#D9DEE6" },
};

const CARD_WIDTH = 340;
const PADDING = 20;
const GRID_WIDTH = CARD_WIDTH - PADDING * 2;
const MAX_COLS = 24;   // dots per row before wrapping to a new row
const MAX_DOT = 22;    // largest dot size (px) for short countdowns
const GAP = 3.5;
const DAY = 86400000;

export const refreshFrequency = 60 * 1000; // update every minute
export const command = "echo";

export const className = `
  top: ${POSITION.top}px;
  left: ${POSITION.left}px;
  font-family: "Avenir Next Condensed", "Helvetica Neue", sans-serif;
`;

// "2026-09-03" → local midnight (not UTC)
const parse = (s) => new Date(s.length === 10 ? s + "T00:00" : s).getTime();

const startOfDay = (t) => {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

// Whole days between two midnights (rounding absorbs daylight-saving shifts)
const daysBetween = (a, b) => Math.round((b - a) / DAY);

// Remembers the day each target date was first seen, so a new date starts a new scale.
const memory = {};
const firstSeen = (date) => {
  const key = "countdown-start:" + date;
  try {
    let saved = localStorage.getItem(key);
    if (!saved) {
      saved = String(startOfDay(Date.now()));
      localStorage.setItem(key, saved);
    }
    return Number(saved);
  } catch (e) {
    if (!memory[key]) memory[key] = startOfDay(Date.now());
    return memory[key];
  }
};

const remainingText = (ms) => {
  if (ms <= 0) return "It's here!";
  const totalMinutes = Math.floor(ms / 60000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;
  if (days > 0) return `${days} ${days === 1 ? "day" : "days"}, ${hours} hr left`;
  if (hours > 0) return `${hours} hr, ${minutes} min left`;
  if (minutes > 0) return `${minutes} min left`;
  return "Less than 1 min left";
};

const Card = ({ cd, now }) => {
  const theme = THEMES[cd.color] || THEMES.navy;
  const target = parse(cd.date);

  // One dot per day from the start day to the target day
  const startDay = cd.start ? startOfDay(parse(cd.start)) : firstSeen(cd.date);
  const total = Math.max(daysBetween(startDay, startOfDay(target)), 1);
  const passed = Math.min(Math.max(daysBetween(startDay, startOfDay(now)), 0), total);

  // Balance the grid: as few rows as possible, rows evenly filled
  const rows = Math.ceil(total / MAX_COLS);
  const cols = Math.ceil(total / rows);
  const size = Math.min(MAX_DOT, (GRID_WIDTH - (cols - 1) * GAP) / cols);

  return (
    <div style={{
      width: CARD_WIDTH,
      boxSizing: "border-box",
      padding: `18px ${PADDING}px`,
      marginBottom: 14,
      borderRadius: 26,
      background: theme.bg,
      boxShadow: "0 6px 20px rgba(0,0,0,0.35)",
    }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <div style={{ color: "#F2EDDE", fontSize: 22, fontWeight: 700, lineHeight: 1.1 }}>
          {cd.title}
        </div>
        <div style={{
          color: theme.dot, opacity: 0.6, fontSize: 22, fontWeight: 700,
          whiteSpace: "nowrap", marginLeft: "auto",
        }}>
          {remainingText(target - now)}
        </div>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, ${size}px)`,
        gap: GAP,
        marginTop: 26,
      }}>
        {Array.from({ length: total }, (_, i) => (
          <div key={i} style={{
            width: size,
            height: size,
            borderRadius: size * 0.28,
            background: theme.dot,
            opacity: i < passed ? 1 : 0.28,   // done = white (left), days left = gray (end)
          }} />
        ))}
      </div>
    </div>
  );
};

export const render = () => {
  const now = Date.now();
  return (
    <div>
      {COUNTDOWNS.map((cd, i) => <Card key={i} cd={cd} now={now} />)}
    </div>
  );
};
