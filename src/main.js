import "./style.css";
import { GAMES } from "./games.js";

const grid = document.querySelector("#game-grid");
const home = document.querySelector("#home");
const player = document.querySelector("#player");
const frame = document.querySelector("#game-frame");
const playerTitle = document.querySelector("#player-title");
const connection = document.querySelector("#connection");

function renderGames() {
  for (const game of GAMES) {
    const card = document.createElement("article");
    card.className = `game-card ${game.status}`;

    const title = document.createElement("h2");
    title.textContent = game.title;

    const tagline = document.createElement("p");
    tagline.textContent = game.tagline;

    const action = document.createElement("button");
    action.type = "button";
    if (game.status === "playable") {
      action.textContent = "Play";
      action.addEventListener("click", () => openGame(game));
    } else {
      action.textContent = "Coming soon";
      action.disabled = true;
    }

    card.append(title, tagline, action);
    grid.append(card);
  }
}

function openGame(game) {
  playerTitle.textContent = game.title;
  frame.src = game.src;
  home.hidden = true;
  player.hidden = false;
}

function closeGame() {
  frame.src = "about:blank";
  player.hidden = true;
  home.hidden = false;
}

document.querySelector("#back-button").addEventListener("click", closeGame);
document.querySelector("#fullscreen-button").addEventListener("click", () => {
  frame.requestFullscreen?.();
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

renderGames();
