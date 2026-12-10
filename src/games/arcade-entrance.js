// Arcade entrance wrapper - Shows 3D title screen before entering the main arcade lobby
// This creates a seamless experience: 3D Title Screen → Auto-enter 3D Arcade

import { titleScreenDefinition } from "./title-screen-enhanced.js";
import { lobbyDefinition } from "./lobby.js";

export function arcadeEntranceDefinition(games, onPlay) {
  let titleGameDefinition = null;
  let titleGameInstance = null;
  
  return {
    title: "Pavin Arcade Entrance",
    create(kit) {
      // Create and show hybrid title screen
      titleGameDefinition = titleScreenDefinition(
        () => {
          // When NEW GAME is clicked:
          // 1. Remove the title screen UI by calling end()
          if (titleGameInstance && titleGameInstance.end) {
            titleGameInstance.end();
          }
          
          // 2. Create the actual lobby game
          const lobbyGame = lobbyDefinition(games, onPlay);
          
          // 3. Launch it after a brief delay for smooth transition
          setTimeout(() => onPlay(lobbyGame), 100);
        },
        onPlay
      );
      
      titleGameInstance = titleGameDefinition.create(kit);
      return titleGameInstance;
    },
    
    end() {
      if (titleGameInstance && titleGameInstance.end) {
        titleGameInstance.end();
      }
    }
  };
}
