import { findPath } from "./lab-nav.js";

export const SEAT_HEIGHT = 0.5;
const WALK_SPEED = 2.2;
const WAIT_TIME = [2, 6];
const BUSY_TIME = [8, 16];
const DISPATCH_GAP = 2.5;
const STUCK_SECONDS = 1.5;

const randomBetween = ([min, max]) => min + Math.random() * (max - min);

export function buildChair(THREE, scene, x, z) {
  const chair = new THREE.Group();
  chair.position.set(x, 0, z);
  const metal = new THREE.MeshStandardMaterial({ color: 0x3a4256, metalness: 0.5, roughness: 0.4 });
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.1, 0.8), metal);
  seat.position.y = SEAT_HEIGHT - 0.05;
  // The robot faces -z toward the bench, so the backrest sits on the +z side.
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.9, 0.1), metal);
  back.position.set(0, SEAT_HEIGHT + 0.45, 0.36);
  chair.add(seat, back);
  for (const dx of [-0.3, 0.3]) {
    for (const dz of [-0.3, 0.3]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, SEAT_HEIGHT - 0.05, 8), metal);
      leg.position.set(dx, (SEAT_HEIGHT - 0.05) / 2, dz);
      chair.add(leg);
    }
  }
  scene.add(chair);
}

// Each robot loops: wait, walk to a free target (a lab seat, an arcade cabinet, or a fuel target), use it, then leave.
// Targets are { kind: "seat" | "cabinet" | "generator" | "reactor", x, z, angle, busy? }, and `angle` is the direction
// the robot faces. A generator target supplies fuel, and a reactor target takes it. A robot carries fuel from one to
// the other. `hooks` = { canUse(target), takeFuel(target) -> bool, pourFuel() -> bool } connects those to the game.
export function createRobotAI(robots, targets, navGrid, hooks = {}) {
  const claimed = new Set();
  for (const robot of robots) {
    robot.ai = { mode: "wait", timer: Math.random() * 4, route: [], target: null, stun: 0, carrying: false };
  }

  // Robots take turns: each dispatch waits for the last one to get going, and the nearest free target goes first.
  let nextDispatch = 0;
  function assign(robot, elapsed) {
    const here = robot.group.position;
    const carrying = robot.ai.carrying;
    const order = targets
      .filter((target) => !claimed.has(target))
      // Carrying robots only head for the reactor. Everyone else never does.
      .filter((target) => (target.kind === "reactor") === carrying)
      .filter((target) => !hooks.canUse || hooks.canUse(target))
      .map((target) => ({ target, distance: Math.hypot(target.x - here.x, target.z - here.z) }))
      .sort((a, b) => a.distance - b.distance)
      .map((entry) => entry.target);
    for (const target of order) {
      const path = findPath(navGrid, { x: here.x, z: here.z }, target);
      if (!path) continue;
      claimed.add(target);
      robot.ai.target = target;
      robot.ai.route = [...path, { x: target.x, z: target.z }];
      robot.ai.mode = "walk";
      robot.ai.lastDistance = Infinity;
      robot.ai.checkTime = 0;
      here.y = 0;
      nextDispatch = elapsed + DISPATCH_GAP;
      return;
    }
    robot.ai.timer = randomBetween(WAIT_TIME);
  }

  // Finishing a fuel target moves the fuel: a generator hands over a unit, and the reactor takes it.
  function finishJob(robot) {
    const { target } = robot.ai;
    if (target.kind === "generator") robot.ai.carrying = Boolean(hooks.takeFuel?.(target));
    else if (target.kind === "reactor" && robot.ai.carrying) robot.ai.carrying = !hooks.pourFuel?.();
  }

  function release(robot) {
    claimed.delete(robot.ai.target);
    robot.ai.target = null;
    robot.group.position.y = 0;
    robot.body.position.y = 0;
    robot.arms.forEach((arm) => (arm.rotation.x = 0));
    robot.ai.mode = "wait";
    robot.ai.timer = randomBetween(WAIT_TIME);
  }

  function update(dt, elapsed) {
    for (const robot of robots) {
      const { ai } = robot;
      const position = robot.group.position;
      if (ai.stun > 0) {
        ai.stun -= dt;
        continue;
      }
      if (ai.mode === "wait") {
        ai.timer -= dt;
        if (ai.timer <= 0 && elapsed >= nextDispatch) assign(robot, elapsed);
      } else if (ai.mode === "walk") {
        // Hover bob and a slight arm swing while walking.
        robot.body.position.y = Math.abs(Math.sin(elapsed * 9)) * 0.05;
        robot.arms.forEach((arm, index) => (arm.rotation.x = Math.sin(elapsed * 9 + index * Math.PI) * 0.5));
        const next = ai.route[0];
        const dx = next.x - position.x;
        const dz = next.z - position.z;
        const distance = Math.hypot(dx, dz);
        const step = WALK_SPEED * dt;
        if (distance > 0.001) robot.group.rotation.y = Math.atan2(dx, dz);
        if (distance <= step) {
          position.x = next.x;
          position.z = next.z;
          ai.route.shift();
          ai.lastDistance = Infinity;
          ai.checkTime = 0;
        } else {
          position.x += (dx / distance) * step;
          position.z += (dz / distance) * step;
        }
        // If a robot stops closing in on its waypoint (e.g. it is pinned against a wall), give up and try again.
        ai.checkTime += dt;
        if (ai.checkTime >= STUCK_SECONDS && ai.route.length > 0) {
          if (distance > ai.lastDistance - 0.2) {
            release(robot);
            continue;
          }
          ai.lastDistance = distance;
          ai.checkTime = 0;
        }
        if (ai.route.length === 0) {
          robot.group.rotation.y = ai.target.angle;
          robot.body.position.y = 0;
          position.y = ai.target.kind === "seat" ? SEAT_HEIGHT : 0;
          ai.mode = "busy";
          ai.timer = randomBetween(ai.target.busy ?? BUSY_TIME);
        }
      } else {
        ai.timer -= dt;
        // Arms reach forward and bob while the robot types or plays.
        const sway = Math.sin(elapsed * 6) * 0.12;
        robot.arms.forEach((arm) => (arm.rotation.x = -Math.PI / 2 + sway));
        if (ai.timer <= 0) {
          finishJob(robot);
          release(robot);
        }
      }
    }
  }

  return { update };
}

// A robot that was spilled on pauses in place for a few seconds.
export function stunRobot(robot, seconds) {
  robot.ai.stun = Math.max(robot.ai.stun, seconds);
}
