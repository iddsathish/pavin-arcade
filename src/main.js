import "./style.css";
import { GAMES } from "./games.js";
import { CATALOG } from "./games/catalog.js";
import { createArenaGame } from "./games/arena.js";
import { runGame } from "./kit.js";

// AI-made games saved by the dev endpoint appear here automatically.
const generatedConfigs = import.meta.glob("./games/generated/*.json", { eager: true, import: "default" });
const AI_GAMES = Object.values(generatedConfigs).map((config) => createArenaGame(config));

const grid = document.querySelector("#game-grid");
const home = document.querySelector("#home");
const player = document.querySelector("#player");
const frame = document.querySelector("#game-frame");
const host = document.querySelector("#game-host");
const playerTitle = document.querySelector("#player-title");
const connection = document.querySelector("#connection");
const categoryFilter = document.querySelector("#category-filter");
const createForm = document.querySelector("#create-form");
const createStatus = document.querySelector("#create-status");

let stopCurrent = null;

function allGames() {
  return [...GAMES, ...CATALOG, ...AI_GAMES];
}

function renderCategories(games) {
  const categories = ["All", ...new Set(games.map((game) => game.category))];
  categoryFilter.replaceChildren(...categories.map((name) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = name;
    chip.dataset.category = name;
    chip.addEventListener("click", () => renderGrid(name));
    return chip;
  }));
}

function renderGrid(category = "All") {
  const games = allGames();
  const shown = category === "All" ? games : games.filter((game) => game.category === category);
  for (const chip of categoryFilter.children) chip.classList.toggle("active", chip.dataset.category === category);

  grid.replaceChildren(...shown.map((game) => {
    const card = document.createElement("article");
    card.className = "game-card";
    const meta = document.createElement("span");
    meta.className = "meta";
    meta.textContent = game.category;
    const title = document.createElement("h2");
    title.textContent = game.title;
    const tagline = document.createElement("p");
    tagline.textContent = game.tag ?? game.tagline;
    const action = document.createElement("button");
    action.type = "button";
    action.textContent = "Play";
    action.addEventListener("click", () => openGame(game));
    card.append(meta, title, tagline, action);
    return card;
  }));
}

function openGame(game) {
  closeGame(false);
  playerTitle.textContent = game.title;
  home.hidden = true;
  player.hidden = false;
  if (game.status === "embed") {
    host.hidden = true;
    frame.hidden = false;
    frame.src = game.src;
    return;
  }
  frame.src = "about:blank";
  frame.hidden = true;
  host.hidden = false;
  stopCurrent = runGame(game, host);
}

function closeGame(goHome = true) {
  stopCurrent?.();
  stopCurrent = null;
  frame.src = "about:blank";
  if (goHome) {
    player.hidden = true;
    home.hidden = false;
  }
}

document.querySelector("#back-button").addEventListener("click", () => closeGame(true));
document.querySelector("#fullscreen-button").addEventListener("click", () => {
  (host.hidden ? frame : host).requestFullscreen?.();
});

createForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const prompt = new FormData(createForm).get("prompt");
  createStatus.textContent = "Writing your game...";
  try {
    const response = await fetch("/api/games", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error(result.error ?? "Posting failed");
    createStatus.textContent = `Posted "${result.title}". Reload to see it in the arcade.`;
    createForm.reset();
  } catch (error) {
    createStatus.textContent = `Could not post: ${error.message}. Posting needs the dev server (npm run dev).`;
  }
});

function updateConnection() {
  connection.textContent = navigator.onLine ? "Online" : "Offline mode";
}
window.addEventListener("online", updateConnection);
window.addEventListener("offline", updateConnection);
updateConnection();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch((error) => {
    console.warn("Offline cache unavailable:", error);
  });
}

renderCategories(allGames());
renderGrid();
