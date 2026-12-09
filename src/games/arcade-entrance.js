// Arcade entrance wrapper - Shows 3D title screen before entering the main arcade lobby
// This creates a seamless experience: 3D Title Screen → Auto-enter 3D Arcade

import { titleScreenDefinition } from "./title-screen-hybrid.js";
import { lobbyDefinition } from "./lobby.js";

export function arcadeEntranceDefinition(games, onPlay) {
  return {
    title: "Pavin Arcade Entrance",
    create(kit) {
      const { renderer } = kit;
      
      let titleShown = false;
      
      // Show 3D title screen immediately
      const startArcade = () => {
        // Create the actual lobby game
        const lobbyGame = lobbyDefinition(games, onPlay);
        // Launch it after a brief delay for smooth transition
        setTimeout(() => onPlay(lobbyGame), 100);
      };
      
      // Create and show hybrid title screen
      const titleGame = titleScreenDefinition(startArcade, onPlay);
      return titleGame.create(kit);
    }
  };
}
