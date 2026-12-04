import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { clampConfig, generateGame } from "../src/ai/generate.js";

describe("AI game config", () => {
  it("clamps out-of-range numbers and rejects bad colours", () => {
    const config = clampConfig({ items: 999, hazards: -4, speed: 50, palette: { floor: "red" } });
    assert.equal(config.items, 30);
    assert.equal(config.hazards, 0);
    assert.equal(config.speed, 16);
    assert.equal(config.palette.floor, 0x101a33);
  });

  it("uses the model result when one is provided and rejects empty prompts", () => {
    const config = generateGame("anything", () => ({ title: "Model Game", items: 4 }));
    assert.equal(config.title, "Model Game");
    assert.equal(config.items, 4);
    assert.throws(() => generateGame("   "), /Describe the game/);
  });

  it("makes ids safe for file names", () => {
    const config = generateGame("Ice/Chase: ../evil!", null);
    assert.match(config.id, /^[a-z0-9-]+$/);
  });
});
