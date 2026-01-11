import { StyleSheet, Text, View } from "react-native";

export default function MeadowBiomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌿 Meadow Biome</Text>

      <Text style={styles.description}>
        Rolling green fields stretch as far as the eye can see.
        Gentle winds carry the scent of wildflowers.
      </Text>

      <View style={styles.creature}>
        <Text style={styles.creatureText}>🦌</Text>
        <Text style={styles.creatureLabel}>Meadow Creature</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#80ed99",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 32,
  },
  creature: {
    alignItems: "center",
  },
  creatureText: {
    fontSize: 48,
  },
  creatureLabel: {
    marginTop: 8,
    fontSize: 14,
  },
});
