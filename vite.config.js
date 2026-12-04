import { defineConfig } from "vite";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { generateGame } from "./src/ai/generate.js";

const GENERATED_DIR = join(import.meta.dirname, "src", "games", "generated");

const GAME_SCHEMA_HINT = `Reply with one JSON object with these keys: id (short kebab-case), title (max 40 chars),
tag (one sentence), items (0-30), hazards (0-12), hazardMode ("chase" or "wander"), hazardSpeed (0-12),
goal (0-50), time (seconds or null), lives (1-9), speed (4-16), jump (boolean),
palette: {floor, player, item, hazard} as "#rrggbb" colors.`;

// Server-side only: the key comes from the OPENAI_API_KEY environment variable and is never written to disk.
async function askOpenAI(prompt) {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: `You design small 3D browser arcade games. ${GAME_SCHEMA_HINT}` },
        { role: "user", content: prompt }
      ]
    })
  });
  if (!response.ok) throw new Error(`OpenAI request failed (${response.status})`);
  const data = await response.json();
  return JSON.parse(data.choices[0].message.content);
}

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
        req.on("end", async () => {
          res.setHeader("Content-Type", "application/json");
          try {
            const { prompt } = JSON.parse(body || "{}");
            if (!prompt?.trim()) throw new Error("Describe the game first.");
            const modelResult = process.env.OPENAI_API_KEY ? await askOpenAI(prompt) : null;
            const config = generateGame(prompt, modelResult ? () => modelResult : null);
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
