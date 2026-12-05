// Boss fights for the space station. Each fight uses the same mini-game shape as the consoles:
// update(dt, pressed, keys), draw(ctx), click(x, y), plus title, done, and score.
export const BOSSES = [
  { id: "drone", name: "Gravemind Drone", hp: 12, coins: 150, color: "#ff5577" },
  { id: "warden", name: "Ironclad Warden", hp: 18, coins: 250, color: "#ffd166" },
  { id: "serpent", name: "Nova Serpent", hp: 24, coins: 400, color: "#4cc9f0" },
];

const W = 640;
const H = 400;
const SHIP_SPEED = 320;
const SHOT_SPEED = 420;
const BOSS_SHOT_SPEED = 220;
const FIRE_COOLDOWN = 0.35;
const BOSS_SHOT_EVERY = 1.2;
const HIT_INVULN = 1;
const PLAYER_LIVES = 3;

export function createBossFight(boss, onWin) {
  const game = {
    title: `Boss: ${boss.name}`,
    done: false,
    won: false,
    score: 0,
    hp: boss.hp,
    lives: PLAYER_LIVES,
    time: 0,
    shipX: W / 2,
    fireCooldown: 0,
    invuln: 0,
    shots: [],
    bossShots: [],
    bossShotTimer: 0,
  };

  game.update = (dt, pressed, keys) => {
    if (game.done) return;
    game.time += dt;
    game.fireCooldown = Math.max(0, game.fireCooldown - dt);
    game.invuln = Math.max(0, game.invuln - dt);

    const move = (keys.has("KeyD") || keys.has("ArrowRight") ? 1 : 0) - (keys.has("KeyA") || keys.has("ArrowLeft") ? 1 : 0);
    game.shipX = Math.min(W - 30, Math.max(30, game.shipX + move * SHIP_SPEED * dt));

    if (keys.has("Space") && game.fireCooldown === 0) {
      game.shots.push({ x: game.shipX, y: H - 60 });
      game.fireCooldown = FIRE_COOLDOWN;
    }

    const bossX = bossPosition(game.time);
    game.bossShotTimer += dt;
    if (game.bossShotTimer >= BOSS_SHOT_EVERY) {
      game.bossShotTimer = 0;
      game.bossShots.push({ x: bossX, y: 110 });
    }

    game.shots = game.shots
      .map((shot) => ({ ...shot, y: shot.y - SHOT_SPEED * dt }))
      .filter((shot) => {
        if (shot.y < 0) return false;
        if (Math.abs(shot.x - bossX) < 60 && shot.y < 140) {
          game.hp -= 1;
          game.score += 1;
          return false;
        }
        return true;
      });

    game.bossShots = game.bossShots
      .map((shot) => ({ ...shot, y: shot.y + BOSS_SHOT_SPEED * dt }))
      .filter((shot) => {
        if (shot.y > H) return false;
        if (game.invuln === 0 && Math.abs(shot.x - game.shipX) < 24 && shot.y > H - 70) {
          game.lives -= 1;
          game.invuln = HIT_INVULN;
          return false;
        }
        return true;
      });

    if (game.hp <= 0) {
      game.won = true;
      game.done = true;
      onWin?.(boss.coins);
    } else if (game.lives <= 0) {
      game.done = true;
    }
  };

  game.click = () => {};

  game.draw = (ctx) => {
    ctx.fillStyle = "#03050d";
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = "rgba(180,220,255,0.5)";
      ctx.fillRect((i * 137) % W, (i * 71 + game.time * 40 * ((i % 3) + 1)) % H, 2, 2);
    }

    const bossX = bossPosition(game.time);
    ctx.fillStyle = boss.color;
    ctx.beginPath();
    ctx.arc(bossX, 90, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#03050d";
    ctx.fillRect(bossX - 24, 80, 16, 10);
    ctx.fillRect(bossX + 8, 80, 16, 10);

    ctx.fillStyle = "#222";
    ctx.fillRect(40, 16, W - 80, 14);
    ctx.fillStyle = boss.color;
    ctx.fillRect(40, 16, (W - 80) * Math.max(0, game.hp) / boss.hp, 14);

    const flicker = game.invuln > 0 && Math.floor(game.time * 12) % 2 === 0;
    if (!flicker) {
      ctx.fillStyle = "#7dffb2";
      ctx.beginPath();
      ctx.moveTo(game.shipX, H - 40);
      ctx.lineTo(game.shipX - 24, H - 16);
      ctx.lineTo(game.shipX + 24, H - 16);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = "#00e5ff";
    for (const shot of game.shots) ctx.fillRect(shot.x - 2, shot.y, 4, 12);
    ctx.fillStyle = boss.color;
    for (const shot of game.bossShots) {
      ctx.beginPath();
      ctx.arc(shot.x, shot.y, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#cfe9ff";
    ctx.font = "16px system-ui, sans-serif";
    ctx.fillText(`Lives ${game.lives}   Boss HP ${Math.max(0, game.hp)}/${boss.hp}`, 16, H - 12);
    if (game.done) {
      ctx.fillStyle = "rgba(0,0,0,0.6)";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = game.won ? "#7dffb2" : "#ff5577";
      ctx.font = "bold 28px system-ui, sans-serif";
      ctx.textAlign = "center";
      const message = game.won ? `You beat the ${boss.name}! +${boss.coins} coins` : `The ${boss.name} won this round`;
      ctx.fillText(message, W / 2, H / 2);
      ctx.textAlign = "start";
    }
  };

  return game;
}

// Left and right sweep. The boss never leaves the screen.
function bossPosition(time) {
  return W / 2 + Math.sin(time * 0.9) * 220;
}
