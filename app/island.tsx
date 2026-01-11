import { StyleSheet, Text, View } from "react-native";
import { useGameStore } from "../src/state/useGameStore";
import IslandGrid from "../src/ui/IslandGrid";

export default function IslandScreen() {
  const island = useGameStore((state) => state.island);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Your Island</Text>
        <Text style={styles.subtitle}>
          Tap a biome to explore it
        </Text>
      </View>

      {/* Island Grid */}
      <IslandGrid island={island} />

      {/* Footer / hint */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          🌿 New biomes will unlock as you grow
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1faee",
  },
  header: {
    alignItems: "center",
    marginTop: 48,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
  footer: {
    alignItems: "center",
    marginTop: 24,
  },
  footerText: {
    fontSize: 12,
    color: "#666",
  },
});