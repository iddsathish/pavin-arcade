# Pavin Arcade - Story Mode & Title Screen Update

## 🎬 New Features

### Title Screen Experience
When you click "Walk the arcade in 3D", you now see an immersive **cinematic title screen** with:
- **Title**: "🎮 PAVIN ARCADE 🎮" with pulsing cyan glow
- **Subtitle**: "SPACE STATION ADVENTURE" in gold lettering
- **Mission Briefing**: Detailed story context with red warning text
- **Control Guide**: Clear instructions for keyboard and mouse
- **Visual Design**: 
  - Neon cyan borders with glowing text effects
  - Dark space-themed gradient background
  - Interactive "▶ START ADVENTURE" button
  - Hover animations on the button

### Story Flow
**When player clicks START ADVENTURE:**
1. Title screen fades out smoothly
2. Automatically enters the 3D arcade lobby
3. Player can then navigate through the arcade world

## 📋 Story Mode Architecture

### Game State System (`story-mode.js`)
Complete story progression tracking:

**Story Chapters:**
- **Chapter 0**: Intro - Initial mission briefing
- **Chapter 1**: Fuel Hunt - Collect fuel canisters
- **Chapter 2**: Lab Discovery - Learn about lab tasks
- **Chapter 3**: Unlock Station - Final objectives complete

**Inventory System (5 slots max):**
```javascript
{
  items: [],         // Items player carries
  fuel_collected: 0, // Current fuel (0-50)
  fuel_needed: 50,   // Total needed
}
```

**Lab Task Tracking:**
```javascript
{
  chemistry_complete: false,
  physics_complete: false,
  lab_tasks_completed: 0,
  lab_tasks_needed: 2,
}
```

**Entity Threat System:**
- `entity_anger_level`: 0-100 scale
- Increases over time as player takes too long
- Affects difficulty and urgency

### Key Functions

```javascript
// Inventory management
addToInventory(item)              // Add item (checks 5-slot limit)
removeFromInventory(index)        // Drop item by slot index
depositFuel(amount)               // Add fuel to room counter

// Progression
completeLabTask(taskId)           // Mark lab task done
completeObjective(objectiveId)    // Track completed objectives
getStoryMessage()                 // Get current chapter dialogue

// Status queries
getFuelProgress()                 // Returns {current, needed, percentage}
getLabProgress()                  // Returns completion status
getInventoryDisplay()             // Returns items and slot info
isStaircaseUnlocked()             // Check if player can enter staircase
getEntityMessage()                // Get threatening NPC dialogue
```

## 🎮 Gameplay Mechanics (Ready to Implement)

### Fuel Collection
- **5 fuel canisters** hidden throughout the station:
  - Chemistry Lab (red canister)
  - Physics Lab (blue canister)
  - Reactor Room (yellow canister)
  - Central Hub (green canister)
  - Hallway (silver canister)
- Each can = 10 fuel units
- Need 50 total to progress

### Fuel Room
- **Location**: South of main station
- **Mechanic**: Player deposits collected fuel
- **UI**: Shows fuel progress bar
- **Completion**: Triggers next story chapter

### Lab Tasks (2 required)
1. **Chemistry Lab - Mineral Extractor**
   - Extract 3 mineral samples
   - Reward: 15 points
   - Type: Puzzle interaction

2. **Physics Lab - Resonance Accelerator**
   - Calibrate frequency to 432 Hz
   - Reward: 15 points
   - Type: Puzzle interaction

### Staircase Access
- **Unlocked after**: Both lab tasks complete
- **Location**: South side of main station
- **Destination**: Racing Platform
- **Style**: 20-step walkable staircase with guardrails

### Entity Mechanic
- **Threat**: Unknown entity watching the player
- **Behavior**: Gets increasingly angry
- **Indicators**: 
  - Dialogue changes as anger increases
  - Visual cues possible (flickering lights, sounds)
  - Time pressure on fuel collection

## 🏗️ File Structure

### New Files
```
src/games/
├── story-mode.js          (Story progression system - 190 lines)
├── title-screen.js        (Title screen UI - 230 lines)
└── arcade-entrance.js     (Wrapper to chain them - 30 lines)
```

### Modified Files
```
src/main.js               (Added arcade-entrance import & wrapper)
```

## 🎨 Visual Design

### Title Screen Colors
- **Background**: Gradient from #0a0e27 (dark blue) → #1a1f3a (navy) → #0d1b2a (black)
- **Text**: #00d4ff (Cyan) with text-shadow glow
- **Title**: #00d4ff with pulse animation
- **Buttons**: Green (#00ff00) to Cyan (#00d4ff) gradient
- **Accent**: #ffd700 (Gold) for important text

### UI Elements
- **Box shadows**: Neon glow effects (box-shadow: 0 0 20px #00d4ff)
- **Borders**: Cyan borders (3px solid #00d4ff)
- **Animations**: Pulse effects on elements
- **Font**: Courier New monospace for sci-fi feel

## 📊 Integration Roadmap

### Phase 1: Basic Integration ✅ COMPLETE
- [x] Title screen displays on arcade entrance
- [x] Auto-transition to lobby after START button
- [x] Story state system ready

### Phase 2: Fuel Collection (TODO)
- [ ] Add fuel canister pickups to station
- [ ] Implement pickup detection
- [ ] Connect to inventory system
- [ ] Add fuel deposit mechanic

### Phase 3: Lab Tasks (TODO)
- [ ] Create interactive lab machines
- [ ] Implement puzzle mechanics
- [ ] Connect to task tracking
- [ ] Add reward system

### Phase 4: Entity AI (TODO)
- [ ] Implement entity spawn
- [ ] Add movement behavior
- [ ] Connect anger system to visuals
- [ ] Create dialogue system

### Phase 5: Polish (TODO)
- [ ] Add sound effects
- [ ] Add particle effects
- [ ] Smooth transitions
- [ ] Save/load game state

## 🔧 Technical Details

### Title Screen Lifecycle
1. **Created**: `titleScreenDefinition()` returns game object
2. **Rendered**: DOM elements created with `createElement()`
3. **Interactive**: Button click triggers `startArcade()`
4. **Cleanup**: Event listeners removed on completion
5. **Transition**: Fades out and calls `onPlay(lobbyGame)`

### Story Mode State Management
- Immutable chapter tracking
- Quest log system ready
- Inventory bounded at 5 slots
- Fuel counter with goal tracking
- Task completion records

### Arcade Entrance Wrapper
```javascript
openGame(arcadeEntranceDefinition(games, openGame))
  ↓
Shows Title Screen
  ↓
User clicks START ADVENTURE
  ↓
Calls startArcade()
  ↓
Loads and launches lobbyDefinition
  ↓
Player enters 3D arcade world
```

## ✨ Future Enhancement Ideas

1. **Save/Load System**: Store player progress in localStorage
2. **Dialogue Trees**: Branching NPC conversations
3. **Item Effects**: Different equipment affects stats
4. **Sound Design**: Ambient music, UI sounds, entity growls
5. **Achievement System**: Badges for completing tasks
6. **Leaderboards**: Track fastest completion times
7. **Multiple Endings**: Decisions affect final outcome
8. **New Areas**: Expand station with more secrets

## 🎯 Ready for Integration

The story mode system is **fully ready** for integration with the existing station. All systems are:
- **Modular**: Can be added incrementally
- **Non-invasive**: Doesn't break existing gameplay
- **Extensible**: Easy to add new features
- **Well-documented**: Clear function signatures

Simply add interactive objects to the station that call the story functions, and the adventure begins!

---

**Status**: ✅ Title Screen & Story Framework Complete  
**Date**: 2026-12-09  
**Version**: 2.0 Story Mode Ready
