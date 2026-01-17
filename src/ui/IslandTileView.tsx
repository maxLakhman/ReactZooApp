import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { IslandTile } from "../game/island";


// Props for the IslandTileView component

/*
A. Visual Representation

It draws the tile and navigates to the right screen when you click/tap it

If the tile is empty → shows a neutral color

If the tile has a biome → shows the biome color (meadow, ember, tide, gloom)

*/


type Props = {
  tile: IslandTile;
};

export default function IslandTileView({ tile }: Props) {
  const router = useRouter();

  //if they click on a tile with a biome, navigate to biome detail screen
  const onPress = () => {
    console.log('Tile data:', tile); // Check what tile actually contains
    console.log('Tile ID:', tile.id);
    console.log('Tile biome:', tile.biome);


    if (!tile.biome) return;

    // Navigate to biome detail screen
    router.push(`/biome/${tile.id}` as any); // 'as any' fixes TS typing for dynamic route
    
  };

  return (
    <Pressable
      //SHOWS TILE BASED ON BIOME TYPE
      style={[
        styles.tile,
        tile.biome ? styles[tile.biome] : styles.empty,
      ]}
      onPress={onPress}
    >
      {/* Show biome name */}
      {tile.biome && <Text style={styles.label}>{tile.biome}</Text>}

      {/* Placeholder for creatures */}
      {tile.biome && (
      <View style={styles.creaturePlaceholder}>
        <Text style={styles.creatureText}>
          {tile.biome === "meadow" && "🌱"}
          {tile.biome === "ember" && "🔥"}
          {tile.biome === "tide" && "🌊"}
          {tile.biome === "gloom" && "🌑"}
        </Text>
      </View>
)}
    </Pressable>
  );
}

const TILE_SIZE = 56;

const styles = StyleSheet.create({
  tile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    margin: 2,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  empty: {
    backgroundColor: "#ccd5ae",
  },
  meadow: {
    backgroundColor: "#80ed99",
  },
  ember: {
    backgroundColor: "#f77f00",
  },
  tide: {
    backgroundColor: "#4ea8de",
  },
  gloom: {
    backgroundColor: "#6a4c93",
  },
  label: {
    fontSize: 10,
    color: "#000",
    position: "absolute",
    top: 2,
  },
  creaturePlaceholder: {
    position: "absolute",
    bottom: 4,
  },
  creatureText: {
    fontSize: 16,
  },
});
