import { defineConfig } from "vite";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { generateGame } from "./src/ai/generate.js";

const GENERATED_DIR = join(import.meta.dirname, "src", "games", "generated");

// Dev-only endpoint: POST /api/games with { prompt } saves a new AI-made game for the arcade.
function gamePostingPlugin() {
  return {
    name: "pavin-arcade-game-posting",
    configureServer(server) {
      server.middlewares.use("/api/games", (req, res) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          return res.end();
        }
        let body = "";
        req.on("data", (chunk) => {
          body += chunk;
          if (body.length > 10_000) req.destroy();
        });
        req.on("end", () => {
          res.setHeader("Content-Type", "application/json");
          try {
            const { prompt } = JSON.parse(body || "{}");
            const config = generateGame(prompt, null);
            mkdirSync(GENERATED_DIR, { recursive: true });
            writeFileSync(join(GENERATED_DIR, `${config.id}.json`), JSON.stringify(config, null, 2));
            res.end(JSON.stringify({ ok: true, id: config.id, title: config.title }));
          } catch (error) {
            res.statusCode = 400;
            res.end(JSON.stringify({ ok: false, error: error.message }));
          }
        });
      });
    }
  };
}

// Relative base so the built site works from any folder and fully offline.
export default defineConfig({
  base: "./",
  plugins: [gamePostingPlugin()]
});
