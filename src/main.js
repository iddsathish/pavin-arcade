import "./style.css";
import { GAMES } from "./games.js";
import { CATALOG } from "./games/catalog.js";
import { runGame } from "./kit.js";
import { lobbyDefinition } from "./games/lobby.js";
import { arcadeEntranceDefinition } from "./games/arcade-entrance.js";

const grid = document.querySelector("#game-grid");
const home = document.querySelector("#home");
const player = document.querySelector("#player");
const frame = document.querySelector("#game-frame");
const host = document.querySelector("#game-host");
const playerTitle = document.querySelector("#player-title");
const connection = document.querySelector("#connection");
const categoryFilter = document.querySelector("#category-filter");
const loader = document.querySelector("#loader");
let loaderTimer = 0;

function showLoader(title) {
  loader.querySelector(".loader-title").textContent = title;
  loader.hidden = false;
  clearTimeout(loaderTimer);
  loaderTimer = setTimeout(() => { loader.hidden = true; }, 1100);
}

let stopCurrent = null;

function allGames() {
  return [...GAMES, ...CATALOG];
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
  showLoader(game.title);
  stopCurrent = runGame(game, host);
}

function closeGame(goHome = true) {
  stopCurrent?.();
  stopCurrent = null;
  clearTimeout(loaderTimer);
  loader.hidden = true;
  frame.src = "about:blank";
  if (goHome) {
    player.hidden = true;
    home.hidden = false;
  }
}

function openLobby() {
  openGame(arcadeEntranceDefinition(allGames(), openGame));
}

document.querySelector("#lobby-button").addEventListener("click", openLobby);
document.querySelector("#back-button").addEventListener("click", () => closeGame(true));
document.querySelector("#fullscreen-button").addEventListener("click", () => {
  (host.hidden ? frame : host).requestFullscreen?.();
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
