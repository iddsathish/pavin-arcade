// Story Mode System - Integrated narrative progression for the space station
// Features: inventory, fuel collection, lab tasks, story objectives, dialogue

export function createStoryMode() {
  const state = {
    // Story progression
    chapter: 0, // 0=intro, 1=fuel_hunt, 2=lab_tasks, 3=unlock_station
    objectives: [],
    completed_tasks: [],
    
    // Inventory system (5 slots)
    inventory: [],
    max_slots: 5,
    fuel_collected: 0,
    fuel_needed: 50,
    
    // Lab task tracking
    lab_tasks_completed: 0,
    lab_tasks_needed: 2,
    chemistry_complete: false,
    physics_complete: false,
    
    // Unlocks
    staircase_unlocked: false,
    entity_anger_level: 0, // 0-100, affects difficulty
  };

  const STORY_DIALOGUE = {
    intro: {
      title: "🚀 SHIP STATUS: CRITICAL",
      messages: [
        "ALERT: Fuel reserves depleted. Ship adrift in asteroid field.",
        "You must explore the station and collect fuel canisters.",
        "Deposit fuel in the FUEL ROOM (marked red on the wall).",
        "Complete lab tasks to unlock the space station.",
        "Beware: An unknown entity is watching... it gets ANGRY if you take too long.",
        "HINT: Use WASD to walk, SPACE to jump, E to interact with objects.",
        "OBJECTIVE: Collect 50 fuel units to restart the ship.",
      ]
    },
    fuel_hunt: {
      title: "⛽ FUEL HUNT STARTED",
      messages: [
        "Fuel canisters have been located throughout the station.",
        "Press E or click fuel cans to collect them.",
        "Each can holds 10 fuel units. Need 5 cans total.",
        "Return to the FUEL ROOM (Red door marker) to deposit.",
      ]
    },
    lab_discovery: {
      title: "🔬 LAB ACCESS",
      messages: [
        "The labs contain experimental machines that may help.",
        "CHEMISTRY LAB: Extract minerals for power generation.",
        "PHYSICS LAB: Calibrate the resonance accelerator.",
        "Complete BOTH labs to unlock the space station staircase.",
      ]
    },
    entity_warning: [
      "⚠️ ENTITY DETECTED - It's getting closer...",
      "⚠️ ENTITY APPROACHING - Hurry up!",
      "⚠️ ENTITY IS VERY ANGRY - MOVE FASTER!",
      "⚠️ CRITICAL: Entity in immediate vicinity!",
    ],
    unlock_station: {
      title: "✨ SPACE STATION UNLOCKED",
      messages: [
        "All objectives complete!",
        "The staircase to the RACING PLATFORM is now accessible.",
        "Walk up the staircase to reach the platform.",
        "The entity has ceased hostile behavior.",
      ]
    }
  };

  const FUEL_ITEM_LOCATIONS = [
    { x: -50, z: 50, name: "Chemistry Lab - Red canister" },
    { x: -50, z: -50, name: "Physics Lab - Blue canister" },
    { x: 50, z: -50, name: "Reactor Room - Yellow canister" },
    { x: 0, z: 25, name: "Central Hub - Green canister" },
    { x: -30, z: 0, name: "Hallway - Silver canister" },
  ];

  const LAB_MACHINES = [
    {
      id: "chemistry_extractor",
      location: { x: -50, z: 50 },
      name: "Mineral Extractor",
      task: "Extract 3 mineral samples",
      reward: 15,
      type: "puzzle",
    },
    {
      id: "physics_resonator",
      location: { x: -50, z: -50 },
      name: "Resonance Accelerator",
      task: "Calibrate frequency to 432 Hz",
      reward: 15,
      type: "puzzle",
    },
  ];

  function addToInventory(item) {
    if (state.inventory.length < state.max_slots) {
      state.inventory.push(item);
      return true;
    }
    return false; // Inventory full
  }

  function removeFromInventory(index) {
    state.inventory.splice(index, 1);
  }

  function depositFuel(amount) {
    state.fuel_collected += amount;
    if (state.fuel_collected >= state.fuel_needed) {
      completeObjective("fuel_deposited");
      state.chapter = 2; // Move to lab tasks
    }
  }

  function completeLabTask(taskId) {
    if (taskId === "chemistry_extractor") {
      state.chemistry_complete = true;
    } else if (taskId === "physics_resonator") {
      state.physics_complete = true;
    }
    
    state.lab_tasks_completed += 1;
    
    if (state.lab_tasks_completed >= state.lab_tasks_needed) {
      state.staircase_unlocked = true;
      state.chapter = 3; // Move to unlock station
      completeObjective("labs_complete");
    }
  }

  function completeObjective(objectiveId) {
    if (!state.completed_tasks.includes(objectiveId)) {
      state.completed_tasks.push(objectiveId);
    }
  }

  function getStoryMessage() {
    switch (state.chapter) {
      case 0:
        return STORY_DIALOGUE.intro;
      case 1:
        return STORY_DIALOGUE.fuel_hunt;
      case 2:
        return STORY_DIALOGUE.lab_discovery;
      case 3:
        return STORY_DIALOGUE.unlock_station;
      default:
        return null;
    }
  }

  function getEntityMessage() {
    const index = Math.min(state.entity_anger_level, STORY_DIALOGUE.entity_warning.length - 1);
    return STORY_DIALOGUE.entity_warning[index];
  }

  function increaseEntityAnger(amount = 10) {
    state.entity_anger_level = Math.min(100, state.entity_anger_level + amount);
  }

  function getFuelProgress() {
    return {
      current: state.fuel_collected,
      needed: state.fuel_needed,
      percentage: Math.round((state.fuel_collected / state.fuel_needed) * 100),
    };
  }

  function getLabProgress() {
    return {
      current: state.lab_tasks_completed,
      needed: state.lab_tasks_needed,
      chemistry_complete: state.chemistry_complete,
      physics_complete: state.physics_complete,
    };
  }

  function getInventoryDisplay() {
    return {
      items: state.inventory,
      slots_used: state.inventory.length,
      slots_total: state.max_slots,
      slots_available: state.max_slots - state.inventory.length,
    };
  }

  function isStaircaseUnlocked() {
    return state.staircase_unlocked;
  }

  function update(deltaTime) {
    // Gradually increase entity anger if player hasn't collected fuel
    if (state.chapter === 1 && state.fuel_collected < state.fuel_needed) {
      state.entity_anger_level = Math.min(100, state.entity_anger_level + (deltaTime * 5)); // Increase over time
    }
  }

  return {
    state,
    addToInventory,
    removeFromInventory,
    depositFuel,
    completeLabTask,
    completeObjective,
    getStoryMessage,
    getEntityMessage,
    increaseEntityAnger,
    getFuelProgress,
    getLabProgress,
    getInventoryDisplay,
    isStaircaseUnlocked,
    update,
    STORY_DIALOGUE,
    FUEL_ITEM_LOCATIONS,
    LAB_MACHINES,
  };
}
