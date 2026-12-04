import { createArenaGame } from "./arena.js";
import { racer, basics } from "./special.js";

const P = (floor, player, item, hazard) => ({ floor, player, item, hazard });

// Each arena game is a rule set for the shared engine.
const arenaConfigs = [
  { id: "gem-rush", title: "Gem Rush", category: "Arcade", tag: "Grab 15 gems before the clock runs out.", items: 6, hazards: 0, goal: 15, time: 60, speed: 9, palette: P(0x101a33, 0x3bd1ff, 0xffd23f, 0xff4d6d) },
  { id: "dodge-dash", title: "Dodge Dash", category: "Action", tag: "Wandering cubes everywhere. Survive as long as you can.", items: 0, hazards: 6, hazardMode: "wander", hazardSpeed: 5, lives: 3, speed: 10, palette: P(0x14101f, 0x7cffcb, 0, 0xff5c8a) },
  { id: "chase-run", title: "Chase Run", category: "Action", tag: "Hunters chase you. Collect 8 stars to escape.", items: 8, hazards: 3, hazardMode: "chase", hazardSpeed: 4.5, goal: 8, lives: 3, speed: 10, palette: P(0x0c1a1a, 0xffffff, 0xffe066, 0xff3b3b) },
  { id: "star-hunt", title: "Star Hunt", category: "Arcade", tag: "Stars are everywhere. Reach 20 before time runs out.", items: 10, hazards: 0, goal: 20, time: 45, speed: 11, palette: P(0x0b0f2a, 0xb388ff, 0xfff59d, 0x000000) },
  { id: "zombie-sprint", title: "Zombie Sprint", category: "Survival", tag: "Slow zombies chase you. Keep moving and survive 60 seconds.", items: 3, hazards: 5, hazardMode: "chase", hazardSpeed: 2.8, time: 60, lives: 2, speed: 11, palette: P(0x1a2a14, 0xf2f2f2, 0x9cff57, 0x4caf50) },
  { id: "lava-lanes", title: "Lava Lanes", category: "Survival", tag: "Lava crawlers sweep the floor. Jump through 12 coins.", items: 12, hazards: 4, hazardMode: "wander", hazardSpeed: 6, goal: 12, lives: 2, speed: 9, jump: true, palette: P(0x2a0d05, 0xffb347, 0xffe082, 0xff5722) },
  { id: "moon-miners", title: "Moon Miners", category: "Adventure", tag: "Mine crystals on the moon. Hit 12 to win.", items: 8, hazards: 2, hazardMode: "wander", hazardSpeed: 3, goal: 12, lives: 3, speed: 8, palette: P(0x2b2b33, 0xdddddd, 0x80deea, 0x90a4ae) },
  { id: "jelly-jump", title: "Jelly Jump", category: "Kids", tag: "Bouncy and silly. Jump to grab 10 jellies.", items: 10, hazards: 0, goal: 10, speed: 9, jump: true, palette: P(0x2a0f3d, 0xff80ab, 0xb2ff59, 0x000000) },
  { id: "bubble-pop", title: "Bubble Pop", category: "Kids", tag: "Pop 12 bubbles and avoid the spiky balls.", items: 12, hazards: 2, hazardMode: "wander", hazardSpeed: 2, goal: 12, lives: 4, speed: 8, palette: P(0x0b2b3a, 0x80d8ff, 0xe1f5fe, 0xff8a80) },
  { id: "coin-canyon", title: "Coin Canyon", category: "Adventure", tag: "Explore the canyon and find 14 coins.", items: 14, hazards: 0, goal: 14, speed: 10, palette: P(0x3a2412, 0xffcc80, 0xffd54f, 0x000000) },
  { id: "snow-sweep", title: "Snow Sweep", category: "Sports", tag: "Sweep up 16 snowflakes before the timer ends.", items: 16, hazards: 0, goal: 16, time: 50, speed: 10, palette: P(0xdde9f2, 0x2979ff, 0xffffff, 0x000000) },
  { id: "ice-breaker", title: "Ice Breaker", category: "Sports", tag: "Rolling ice blocks try to knock you off course.", items: 6, hazards: 5, hazardMode: "wander", hazardSpeed: 5.5, goal: 6, lives: 3, speed: 9, palette: P(0xbfe9ff, 0x0d47a1, 0x4fc3f7, 0xb3e5fc) },
  { id: "desert-drift", title: "Desert Drift", category: "Racing", tag: "Drift between dunes and grab 9 cactus flowers.", items: 9, hazards: 3, hazardMode: "wander", hazardSpeed: 3.5, goal: 9, lives: 3, speed: 12, palette: P(0xd9a441, 0xff7043, 0xf06292, 0x6d4c41) },
  { id: "neon-tag", title: "Neon Tag", category: "Action", tag: "A neon chaser is 'it'. Tag it back by collecting 10 orbs.", items: 10, hazards: 1, hazardMode: "chase", hazardSpeed: 6, goal: 10, lives: 2, speed: 12, palette: P(0x05020f, 0x00e5ff, 0xff00e5, 0xffea00) },
  { id: "tiny-titans", title: "Tiny Titans", category: "Action", tag: "Giant hazards roll around you. Survive 90 seconds.", items: 0, hazards: 2, hazardMode: "wander", hazardSpeed: 4, time: 90, lives: 4, speed: 8, palette: P(0x1b1b2f, 0xf06292, 0, 0x7e57c2) },
  { id: "treasure-trail", title: "Treasure Trail", category: "Adventure", tag: "Follow the trail and collect 10 treasures.", items: 10, hazards: 1, hazardMode: "wander", hazardSpeed: 2.5, goal: 10, lives: 3, speed: 9, palette: P(0x1f3d1f, 0xffd740, 0xffab00, 0x795548) },
  { id: "frost-fang", title: "Frost Fang", category: "Survival", tag: "Frozen wolves hunt you. Survive 75 seconds.", items: 4, hazards: 4, hazardMode: "chase", hazardSpeed: 3.6, time: 75, lives: 3, speed: 10, palette: P(0xcfe8ff, 0x37474f, 0xb3e5fc, 0x546e7a) },
  { id: "pinball-pit", title: "Pinball Pit", category: "Arcade", tag: "Bouncing bumpers zip around the pit. Score 18 points.", items: 8, hazards: 4, hazardMode: "wander", hazardSpeed: 7, goal: 18, lives: 3, speed: 11, palette: P(0x0a0a2a, 0xffffff, 0xff9800, 0xe91e63) },
  { id: "space-stroll", title: "Space Stroll", category: "Adventure", tag: "Float calmly and collect 8 stardust specks.", items: 8, hazards: 0, goal: 8, speed: 7, jump: true, palette: P(0x080a1c, 0xcfd8dc, 0x80cbc4, 0x000000) },
  { id: "mega-maze", title: "Mega Maze", category: "Puzzle", tag: "Find 12 keys around the arena. Watch for the guards.", items: 12, hazards: 3, hazardMode: "wander", hazardSpeed: 2.2, goal: 12, lives: 3, speed: 9, palette: P(0x20162a, 0xc5e1a5, 0xfff176, 0x8d6e63) },
  { id: "sky-hop", title: "Sky Hop", category: "Kids", tag: "Hop onto floating gems. Collect 9 to win.", items: 9, hazards: 0, goal: 9, speed: 9, jump: true, palette: P(0x1a2e5a, 0xffab91, 0xfff9c4, 0x000000) },
  { id: "rocket-rally", title: "Rocket Rally", category: "Racing", tag: "Fast and loose. Collect 12 boost pads and avoid the wrecks.", items: 12, hazards: 3, hazardMode: "wander", hazardSpeed: 6, goal: 12, lives: 3, speed: 14, palette: P(0x0d1b2a, 0xff6e40, 0x69f0ae, 0xb0bec5) },
  { id: "cactus-cove", title: "Cactus Cove", category: "Adventure", tag: "Hop cactus to cactus and gather 10 sunstones.", items: 10, hazards: 2, hazardMode: "wander", hazardSpeed: 2, goal: 10, lives: 3, speed: 8, palette: P(0xe6b86b, 0x558b2f, 0xffee58, 0x33691e) },
  { id: "shadow-stalk", title: "Shadow Stalk", category: "Survival", tag: "A shadow follows you in the dark. Survive 80 seconds.", items: 2, hazards: 1, hazardMode: "chase", hazardSpeed: 4.2, time: 80, lives: 2, speed: 9, palette: P(0x000000, 0xeceff1, 0x90caf9, 0x212121) },
  { id: "candy-chaos", title: "Candy Chaos", category: "Kids", tag: "Grab 14 candies. Gummy blobs wobble around.", items: 14, hazards: 3, hazardMode: "wander", hazardSpeed: 2.5, goal: 14, lives: 4, speed: 10, palette: P(0x3d1d4a, 0xff4081, 0xffe082, 0x7c4dff) },
  { id: "robot-roundup", title: "Robot Roundup", category: "Action", tag: "Robots patrol the grid. Collect 10 parts to win.", items: 10, hazards: 4, hazardMode: "wander", hazardSpeed: 3, goal: 10, lives: 3, speed: 9, palette: P(0x1c2331, 0x90a4ae, 0xffca28, 0x607d8b) },
  { id: "crystal-caves", title: "Crystal Caves", category: "Adventure", tag: "Glowing crystals hide in the caves. Find 11 to win.", items: 11, hazards: 2, hazardMode: "wander", hazardSpeed: 2.8, goal: 11, lives: 3, speed: 9, palette: P(0x14122a, 0xb39ddb, 0x64ffda, 0x4527a0) },
  { id: "penguin-slide", title: "Penguin Slide", category: "Sports", tag: "Slide across the ice and collect 8 fish before the timer ends.", items: 8, hazards: 2, hazardMode: "wander", hazardSpeed: 4, goal: 8, time: 55, lives: 3, speed: 11, palette: P(0xe3f2fd, 0x263238, 0xff7043, 0x90caf9) }
];

export const CATALOG = [basics, racer, ...arenaConfigs.map(createArenaGame)];
