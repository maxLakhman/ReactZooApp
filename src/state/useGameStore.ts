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

import { create } from "zustand";
import { BiomeType, Island } from "../game/island";

type Tile = {
  id: string;
  biome: BiomeType | null;
};

type EssenceCount = {
  meadow: number;
  ember: number;
  tide: number;
  gloom: number;
};

/*
This function creates the initial game state.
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
Right now just the island
creatures
essence
eggs
lastTick
*/
type GameState = {
  island: Island;
  essence: EssenceCount;
  lastCollectionTime: number;
  // Actions to modify the island
  setBiome: (tileId: string, biome: BiomeType | null) => void;
  addRandomBiome: () => void;
  addMeadowBiome: () => void;
  addTideBiome: () => void;
  addEmberBiome: () => void;
  addGloomBiome: () => void;

  // Essence actions
  collectEssence: () => void;
  spendEssence: (type: BiomeType, amount: number) => boolean;
};

/*
This is the key line.
Creates a global store
Initializes it with:
island = createStarterIsland()
*/
export const useGameStore = create<GameState>((set, get) => ({
  island: createStarterIsland(),
  essence: {
    meadow: 0,
    ember: 0,
    tide: 0,
    gloom: 0,
  },
  lastCollectionTime: Date.now(),
  
  // Set a specific tile's biome
  setBiome: (tileId: string, biome: BiomeType | null) => {
    set((state) => ({
      island: {
        ...state.island,
        tiles: state.island.tiles.map((tile) =>
          tile.id === tileId ? { ...tile, biome } : tile
        ),
      },
    }));
  },
  
  // Add a random biome to an empty tile
  addRandomBiome: () => {
    set((state) => {
      const emptyTiles = state.island.tiles.filter((tile) => tile.biome === null);
      
      if (emptyTiles.length === 0) {
        console.log("No empty tiles available!");
        return state;
      }
      
      const randomTile = emptyTiles[Math.floor(Math.random() * emptyTiles.length)];
      const biomes: BiomeType[] = ["meadow", "ember", "tide", "gloom"];
      const randomBiome = biomes[Math.floor(Math.random() * biomes.length)];
      
      return {
        island: {
          ...state.island,
          tiles: state.island.tiles.map((tile) =>
            tile.id === randomTile.id ? { ...tile, biome: randomBiome } : tile
          ),
        },
      };
    });
  },

  addMeadowBiome: () => {
    set((state) => {
      const emptyTiles = state.island.tiles.filter((tile) => tile.biome === null);

      if (emptyTiles.length === 0) {
        console.log("No empty tiles available!");
        return state;
      }

      const targetTile = emptyTiles[0];

      return {
        island: {
          ...state.island,
          tiles: state.island.tiles.map((tile) =>
            tile.id === targetTile.id ? { ...tile, biome: "meadow" } : tile
          ),
        },
      };
    });
  },

  addEmberBiome: () => {
    set((state) => {
      const emptyTiles = state.island.tiles.filter((tile) => tile.biome === null);

      if (emptyTiles.length === 0) {
        console.log("No empty tiles available!");
        return state;
      }

      const targetTile = emptyTiles[0];

      return {
        island: {
          ...state.island,
          tiles: state.island.tiles.map((tile) =>
            tile.id === targetTile.id ? { ...tile, biome: "ember" } : tile
          ),
        },
      };
    });
  },

  addTideBiome: () => {
    set((state) => {
      const emptyTiles = state.island.tiles.filter((tile) => tile.biome === null);

      if (emptyTiles.length === 0) {
        console.log("No empty tiles available!");
        return state;
      }

      const targetTile = emptyTiles[0];

      return {
        island: {
          ...state.island,
          tiles: state.island.tiles.map((tile) =>
            tile.id === targetTile.id ? { ...tile, biome: "tide" } : tile
          ),
        },
      };
    });
  },

  addGloomBiome: () => {
    set((state) => {
      const emptyTiles = state.island.tiles.filter((tile) => tile.biome === null);

      if (emptyTiles.length === 0) {
        console.log("No empty tiles available!");
        return state;
      }

      const targetTile = emptyTiles[0];

      return {
        island: {
          ...state.island,
          tiles: state.island.tiles.map((tile) =>
            tile.id === targetTile.id ? { ...tile, biome: "gloom" } : tile
          ),
        },
      };
    });
  },

  // Collect essence from all biomes
  collectEssence: () => {
  set((state) => {
    const now = Date.now();
    const timeSinceLastCollection = now - state.lastCollectionTime;
    
    // Calculate how many 30-second intervals have passed
    const intervals = Math.floor(timeSinceLastCollection / 30000);
    
    // If no intervals have passed, don't collect
    if (intervals === 0) {
      return state;
    }

    // Count how many of each biome type exist
    const biomeCounts: EssenceCount = {
      meadow: 0,
      ember: 0,
      tide: 0,
      gloom: 0,
    };

    state.island.tiles.forEach((tile) => {
      if (tile.biome) {
        biomeCounts[tile.biome]++;
      }
    });

    // Add essence based on biome counts and intervals
    const newEssence: EssenceCount = {
      meadow: state.essence.meadow + (biomeCounts.meadow * intervals),
      ember: state.essence.ember + (biomeCounts.ember * intervals),
      tide: state.essence.tide + (biomeCounts.tide * intervals),
      gloom: state.essence.gloom + (biomeCounts.gloom * intervals),
    };

    console.log(`Collected essence! Intervals: ${intervals}`, biomeCounts);

    return {
      essence: newEssence,
      lastCollectionTime: now,
    };
  });
  },

  // Spend essence (returns true if successful, false if not enough)
  spendEssence: (type: BiomeType, amount: number) => {
    const state = get();
    
    if (state.essence[type] >= amount) {
      set((state) => ({
        essence: {
          ...state.essence,
          [type]: state.essence[type] - amount,
        },
      }));
      return true;
    }
    
    return false;
  },
}));