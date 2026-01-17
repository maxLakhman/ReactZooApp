import { StyleSheet, View } from "react-native";
import { Island } from "../game/island";
import IslandTileView from "./IslandTileView";

type Props = {
  island: Island;
};

/*
What IslandGrid does

IslandGrid is a pure layout component. Its only job is to:

Take an Island (domain data)

Render all tiles using IslandTileView

Arrange them visually into a grid
*/


export default function IslandGrid({ island }: Props) {
  // Assuming your island has width/height or you can calculate from tiles
  // Adjust TILE_SIZE to match your IslandTileView dimensions
  const TILE_SIZE = 56;
  const TILE_MARGIN = 2;
  const TOTAL_TILE_SIZE = TILE_SIZE + (TILE_MARGIN * 2); // 60px
  const gridWidth = island.width * TOTAL_TILE_SIZE; // Assuming island has a width property
  
  return (
    <View style={[styles.grid, { width: gridWidth }]}>
      {island.tiles.map((tile) => (
        <IslandTileView key={tile.id} tile={tile} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignSelf: "center",
  },
});