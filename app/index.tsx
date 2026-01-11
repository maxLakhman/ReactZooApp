import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>My Monster Island</Text>
      <Text style={styles.subtitle}>
        Build biomes. Discover creatures. Shape the island.
      </Text>

      {/* Main action */}
      <Pressable
        style={styles.playButton}
        onPress={() => router.push("/island")}
      >
        <Text style={styles.playButtonText}>Enter Island</Text>
      </Pressable>

      {/* Flavor / footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>🌿 🔥 🌊 🌑</Text>
        <Text style={styles.footerSubtext}>
          A quiet world waits for you.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1faee",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#555",
    marginBottom: 40,
  },
  playButton: {
    backgroundColor: "#80ed99",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    marginBottom: 40,
  },
  playButtonText: {
    fontSize: 18,
    fontWeight: "600",
  },
  footer: {
    position: "absolute",
    bottom: 40,
    alignItems: "center",
  },
  footerText: {
    fontSize: 20,
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 12,
    color: "#666",
  },
});


