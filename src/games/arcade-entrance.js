// Arcade entrance wrapper - Shows title screen before entering the main arcade lobby
// This creates a seamless experience: Title Screen → Auto-enter 3D Arcade

import { titleScreenDefinition } from "./title-screen.js";
import { lobbyDefinition } from "./lobby.js";

export function arcadeEntranceDefinition(games, onPlay) {
  return {
    title: "Pavin Arcade Entrance",
    create(kit) {
      const { renderer } = kit;
      
      let titleShown = false;
      
      // Show title screen immediately
      const startArcade = () => {
        // Create the actual lobby game
        const lobbyGame = lobbyDefinition(games, onPlay);
        // Launch it after a brief delay for smooth transition
        setTimeout(() => onPlay(lobbyGame), 100);
      };
      
      // Create and show title screen - it will call startArcade when user clicks START
      const titleGame = titleScreenDefinition(startArcade, onPlay);
      return titleGame.create(kit);
    }
  };
}
