import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BiomeType } from "../src/game/island";
import { useGameStore } from "../src/state/useGameStore";

export default function SelectTileScreen() {
  const router = useRouter();
  const { biome } = useLocalSearchParams<{ biome: BiomeType }>();
  const island = useGameStore((state) => state.island);
  const setBiome = useGameStore((state) => state.setBiome);

  // Get biome display info
  const getBiomeInfo = (biomeType: BiomeType) => {
    const biomeMap = {
      meadow: { name: "Meadow", emoji: "🌱", color: "#80ed99" },
      ember: { name: "Ember", emoji: "🔥", color: "#f77f00" },
      tide: { name: "Tide", emoji: "🌊", color: "#4ea8de" },
      gloom: { name: "Gloom", emoji: "🌑", color: "#6a4c93" },
    };
    return biomeMap[biomeType];
  };

  const biomeInfo = biome ? getBiomeInfo(biome) : null;

  const handleTileSelect = (tileId: string, currentBiome: BiomeType | null) => {
    // Only allow placing on empty tiles
    if (currentBiome !== null) {
      alert("This tile is already occupied!");
      return;
    }

    if (!biome) {
      alert("No biome selected!");
      return;
    }

    // Place the biome on the selected tile
    setBiome(tileId, biome);

    // Show success message and navigate back
    alert(`${biomeInfo?.name} biome placed!`);
    router.push("/island");
  };

  const TILE_SIZE = 56;
  const TILE_MARGIN = 2;
  const TOTAL_TILE_SIZE = TILE_SIZE + TILE_MARGIN * 2;
  const gridWidth = island.width * TOTAL_TILE_SIZE;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Cancel</Text>
        </Pressable>
        <Text style={styles.title}>Place Biome</Text>
      </View>

      {/* Instructions */}
      {biomeInfo && (
        <View style={styles.instructions}>
          <Text style={styles.instructionText}>
            {biomeInfo.emoji} Tap an empty tile to place your {biomeInfo.name} biome
          </Text>
        </View>
      )}

      {/* Grid */}
      <View style={styles.gridContainer}>
        <View style={[styles.grid, { width: gridWidth }]}>
          {island.tiles.map((tile) => {
            const isEmpty = tile.biome === null;
            
            return (
              <Pressable
                key={tile.id}
                style={[
                  styles.tile,
                  isEmpty ? styles.emptyTile : styles.occupiedTile,
                  isEmpty && biomeInfo && { borderColor: biomeInfo.color, borderWidth: 2 },
                ]}
                onPress={() => handleTileSelect(tile.id, tile.biome)}
              >
                {tile.biome ? (
                  <Text style={styles.tileLabel}>{tile.biome}</Text>
                ) : (
                  <Text style={styles.emptyLabel}>+</Text>
                )}
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Footer hint */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          💡 Empty tiles are highlighted and available
        </Text>
      </View>
    </View>
  );
}

const TILE_SIZE = 56;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1faee",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#ccd5ae",
    borderBottomWidth: 2,
    borderBottomColor: "#a4ac86",
  },
  backButton: {
    padding: 8,
  },
  backText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginLeft: 16,
  },
  instructions: {
    padding: 16,
    backgroundColor: "#e9edc9",
    alignItems: "center",
  },
  instructionText: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  gridContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignSelf: "center",
  },
  tile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    margin: 2,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyTile: {
    backgroundColor: "#ccd5ae",
  },
  occupiedTile: {
    backgroundColor: "#a4ac86",
    opacity: 0.5,
  },
  tileLabel: {
    fontSize: 10,
    color: "#000",
  },
  emptyLabel: {
    fontSize: 24,
    color: "#555",
    fontWeight: "bold",
  },
  footer: {
    alignItems: "center",
    padding: 16,
  },
  footerText: {
    fontSize: 12,
    color: "#666",
  },
});