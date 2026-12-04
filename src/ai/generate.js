// Turns a text idea into a validated arena-game config.
// generateWithModel is the hook for a real AI model. Until one is connected, the keyword
// generator below produces a deterministic config so the posting flow works end to end.
const LIMITS = { items: [0, 30], hazards: [0, 12], hazardSpeed: [0, 12], speed: [4, 16], goal: [0, 50], time: [0, 300], lives: [1, 9] };
const MODES = ["collect", "dodge", "survive"];
const HAZARD_MODES = ["chase", "wander"];

export function clampConfig(raw) {
  const clamp = (value, [min, max], fallback) => {
    const number = Number(value);
    if (!Number.isFinite(number)) return fallback;
    return Math.min(max, Math.max(min, Math.round(number * 10) / 10));
  };
  const palette = raw.palette ?? {};
  const color = (value, fallback) => (/^#[0-9a-f]{6}$/i.test(value ?? "") ? Number.parseInt(value.slice(1), 16) : fallback);
  return {
    id: String(raw.id ?? "ai-game").toLowerCase().replace(/[^a-z0-9-]/g, "-").slice(0, 40) || "ai-game",
    title: String(raw.title ?? "AI Game").slice(0, 40),
    category: "AI made",
    tag: String(raw.tag ?? "A game made by the arcade AI.").slice(0, 120),
    items: Math.round(clamp(raw.items, LIMITS.items, 6)),
    hazards: Math.round(clamp(raw.hazards, LIMITS.hazards, 2)),
    hazardMode: HAZARD_MODES.includes(raw.hazardMode) ? raw.hazardMode : "wander",
    hazardSpeed: clamp(raw.hazardSpeed, LIMITS.hazardSpeed, 3),
    goal: Math.round(clamp(raw.goal, LIMITS.goal, 10)),
    time: raw.time ? clamp(raw.time, LIMITS.time, 60) : undefined,
    lives: Math.round(clamp(raw.lives, LIMITS.lives, 3)),
    speed: clamp(raw.speed, LIMITS.speed, 9),
    jump: Boolean(raw.jump),
    palette: {
      floor: color(palette.floor, 0x101a33),
      player: color(palette.player, 0x3bd1ff),
      item: color(palette.item, 0xffd23f),
      hazard: color(palette.hazard, 0xff4d6d)
    }
  };
}

const THEMES = [
  { words: ["lava", "fire", "volcano"], palette: { floor: "#2a0d05", player: "#ffb347", item: "#ffe082", hazard: "#ff5722" }, hazardMode: "wander" },
  { words: ["ice", "snow", "frost", "winter"], palette: { floor: "#cfe8ff", player: "#37474f", item: "#b3e5fc", hazard: "#546e7a" }, hazardMode: "chase" },
  { words: ["space", "moon", "star"], palette: { floor: "#080a1c", player: "#cfd8dc", item: "#80cbc4", hazard: "#7e57c2" }, hazardMode: "wander" },
  { words: ["jungle", "forest", "grass"], palette: { floor: "#1f3d1f", player: "#ffd740", item: "#ffab00", hazard: "#795548" }, hazardMode: "wander" }
];

// Keyword placeholder: reads the prompt and picks rules and colors from it.
export function generateWithKeywords(prompt) {
  const text = prompt.toLowerCase();
  const theme = THEMES.find((entry) => entry.words.some((word) => text.includes(word))) ?? THEMES[0];
  const chase = /chase|hunt|monster|zombie|wolf/.test(text);
  const timed = /timer|time|seconds|clock|race/.test(text);
  const title = prompt.trim().split(/\s+/).slice(0, 4).map((word) => word[0]?.toUpperCase() + word.slice(1)).join(" ") || "AI Game";
  return clampConfig({
    id: title.toLowerCase().replace(/\s+/g, "-"),
    title,
    tag: `Made from the idea: "${prompt.trim().slice(0, 90)}"`,
    items: 8,
    hazards: chase ? 3 : 2,
    hazardMode: chase ? "chase" : theme.hazardMode,
    hazardSpeed: chase ? 3.5 : 3,
    goal: 10,
    time: timed ? 60 : undefined,
    lives: 3,
    speed: 9,
    jump: /jump|bounce/.test(text),
    palette: theme.palette
  });
}

export function generateGame(prompt, generateWithModel) {
  if (!prompt || !prompt.trim()) throw new Error("Describe the game first.");
  const raw = generateWithModel ? generateWithModel(prompt) : generateWithKeywords(prompt);
  return clampConfig(raw);
}
