export type BiomeType = "meadow" | "ember" | "tide" | "gloom";

export type IslandTile = {
  id: string;
  biome: BiomeType | null; // null = empty tile
};

export type Island = {
  width: number;
  height: number;
  tiles: IslandTile[];
};
