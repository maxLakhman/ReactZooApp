import { create } from "zustand";
import { Island } from "../game/island";

/*
useGameStore.ts
│
├── holds island data
│
├── IslandGrid reads island
│
├── IslandTileView reads tile
│
└── Later: actions modify island

This file is:

The authoritative world state

Nothing else should “invent” island data.
*/

type Tile = {
  id: string;
  biome: "meadow" | null;
};

/*
This function creates the initial game state.
Think of it as:
“What does the world look like when the player starts the game?”
*/
const createStarterIsland = (): Island => {
  const width = 6;
  const height = 6;

  const tiles: Tile[] = Array.from({ length: width * height }, (_, i) => ({
  id: `tile-${i}`,
  biome: i === 7 ? "meadow" : null,
}));

  return { width, height, tiles };
};

/*
This defines everything your store contains.
Right now:
Just the island
creatures
essence
eggs
lastTick
*/
type GameState = {
  island: Island;
};

/*
This is the key line.
What this does:
Creates a global store
Initializes it with:
island = createStarterIsland()
*/
export const useGameStore = create<GameState>(() => ({
  island: createStarterIsland(),
}));
