# Pavin Station Expansion - Interconnected Space Station & Volcano

## Overview
The Pavin Station has been significantly expanded from a 60x60 unit hub to a 120x120 unit interconnected space station with multiple labs, reactor rooms, and a dangerous volcano chamber. All areas are connected via physical hallways (no teleportation), and a new health/kill tracking system has been implemented.

## Key Features Added

### 1. **Expanded Station Layout**
- **Previous**: 60x60 unit central hub
- **New**: 120x120 unit main station area plus 4 lab rooms + 1 volcano chamber
- **Doubled Size**: HALF constant changed from 30 to 60

### 2. **New Interconnected Rooms**
Connected via actual hallways with no teleportation:

#### Lab Rooms:
1. **Chemistry Lab** (-50, 50) - 24x20 units
2. **Physics Lab** (-50, -50) - 24x20 units  
3. **Reactor Room** (50, -50) - 24x20 units
4. **Anomaly Zone** (50, 50) - 24x20 units

Each room has:
- Full perimeter walls
- Door gaps for entry/exit
- Connected via dedicated hallways

#### Volcano Chamber (50, 50 center):
- Radius: 25 units
- Dangerous lava floor
- Heat damage mechanics
- Atmospheric lava core structure
- Special volcanic lighting (orange/red glow)

### 3. **Hallway Network**
Complete interconnected walkway system:
- **East-West Main Hallway**: Connects east and west sections
- **North-South Main Hallway**: Connects north and south sections
- **Chemistry Access**: Links Chemistry Lab to main hub
- **Physics Access**: Links Physics Lab to main hub
- **Reactor Access**: Links Reactor Room to main hub
- **Volcano Access**: Links Volcano Chamber to main hub

**All hallways are walkable with 5-6 unit widths - no teleportation!**

### 4. **Player Health & Kill System**

#### New Player Properties:
```javascript
player = {
  x, z, yaw,           // Position and rotation
  health: 100,         // Current health (0-100)
  kills: 0,            // Enemy kill counter
  isDamaged: false,    // Damage state flag
  damageTime: 0        // Damage effect timer
}
```

#### Health Mechanics:
- **Max Health**: 100 HP
- **Health Display**: Shows current/max in HUD
- **Damage System**: `takeDamage(amount)` function
- **Recovery System**: `recoverHealth(amount)` function
- **Death**: Game returns to arcade at 0 HP

#### Volcano Heat Damage:
- Proximity-based damage system
- Inner 5 units from volcano center = max damage
- Damage intensity scales with distance
- Random chance of heat damage events
- Visual feedback: "🔥 HEAT DAMAGE!" messages

#### Kill Tracking:
- `addKill()` function increments kill counter
- Displays "🎯 ENEMY DEFEATED! Kills: X" message
- Kill count visible in HUD

### 5. **HUD Updates**
**New HUD Display Format**:
```
Pavin Station · Health {current}/{max} · Kills {count} · Coins {amount} · WASD move · arrows or drag to look · E to interact
```

## Technical Implementation

### Constants Added:
```javascript
const MAX_HEALTH = 100;
const ENEMY_DAMAGE = 15;

const VOLCANO_CHAMBER = {
  centerX: 50,
  centerZ: 50,
  radius: 25,
  roomX: 55,
  roomZ: 55
};

const LAB_ROOMS = [
  { name: "Chemistry Lab", x: -50, z: 50, w: 24, h: 20, doorDir: "east" },
  { name: "Physics Lab", x: -50, z: -50, w: 24, h: 20, doorDir: "east" },
  { name: "Reactor Room", x: 50, z: -50, w: 24, h: 20, doorDir: "west" },
  { name: "Anomaly Zone", x: 50, z: 50, w: 24, h: 20, doorDir: "west" }
];

const HALLWAYS = [
  { from: { x: -24, z: 0 }, to: { x: 24, z: 0 }, width: 6, name: "East-West Main Hallway" },
  { from: { x: 0, z: -24 }, to: { x: 0, z: 24 }, width: 6, name: "North-South Main Hallway" },
  // ... more hallways for each lab room
];
```

### New Functions:
1. **`takeDamage(amount)`** - Apply damage to player, trigger death sequence
2. **`addKill()`** - Increment kill counter, show notification
3. **`recoverHealth(amount)`** - Heal player up to MAX_HEALTH
4. **Volcano Damage System** - Proximity-based heat damage in updateStation()

### Modified Functions:
- **`updateStation(dt, pressed)`** - Added volcano damage zone detection
- **Player State** - Added health, kills, isDamaged properties
- **HUD Display** - Shows health and kill counts

### Visual Enhancements:
- **Volcano Material**: Dark red (0x8B0000) with orange emissive glow (0xFF4500)
- **Lava Floor**: Cylindrical geometry with high poly count (64 segments)
- **Volcano Core**: Tall structure (12 units high) for atmosphere
- **Lighting**: Two point lights for volcanic ambiance
  - Primary: 50 intensity orange light
  - Secondary: 40 intensity tomato light at offset position

## Gameplay Flow

### Exploration Path:
1. Start at Main Hub (0, 0)
2. Walk through hallways to reach Lab Rooms
3. Enter Chemistry Lab via hallway - no instant teleport
4. Cross interconnected halls to Reactor Room
5. Navigate carefully through Volcano Chamber
   - Take incremental heat damage as you approach lava
   - Turn back if health gets too low
   - Return to main hub via hallway
6. Continue exploring other labs

### Combat/Survival:
- Monitor health bar in HUD
- Avoid staying too long in volcano
- Defeat enemies to gain kills
- Kill counter shows progress throughout the game
- Game ends and returns to arcade if health reaches 0

## File Changes
**Modified**: `src/games/station.js`
- Station size doubled
- 4 new lab rooms with walls and doors
- 6 new hallway sections
- Volcano chamber with lava and core structure
- Player health and kill system
- Proximity-based damage mechanics
- Enhanced HUD display

## Future Enhancements
- Add enemy spawners in lab rooms
- Implement health pickups in lab areas
- Create interactive consoles in each lab room
- Add secret passages between labs
- Implement progressive difficulty based on health
- Add temperature meter for volcano proximity
