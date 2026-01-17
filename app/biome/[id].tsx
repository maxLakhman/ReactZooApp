import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BiomeType } from "../../src/game/island";
import { useGameStore } from "../../src/state/useGameStore";

type CreatureInfo = {
  name: string;
  emoji: string;
  description: string;
  rarity: string;
};

// Define creatures for each biome type
const BIOME_CREATURES: Record<BiomeType, CreatureInfo> = {
  meadow: {
    name: "Grass Sprite",
    emoji: "🌿",
    description: "A gentle creature that tends to the meadow's flowers and grasses. It thrives in peaceful, sunny environments.",
    rarity: "Common",
  },
  ember: {
    name: "Flame Drake",
    emoji: "🔥",
    description: "A fierce dragon-like creature born from volcanic flames. It radiates intense heat and guards its territory fiercely.",
    rarity: "Rare",
  },
  tide: {
    name: "Wave Dolphin",
    emoji: "🐬",
    description: "An aquatic creature that rides the ocean currents. Known for its playful nature and intelligence.",
    rarity: "Uncommon",
  },
  gloom: {
    name: "Shadow Wraith",
    emoji: "👻",
    description: "A mysterious entity that dwells in darkness. It whispers secrets from the shadowy depths.",
    rarity: "Epic",
  },
};

const BIOME_COLORS: Record<BiomeType, string> = {
  meadow: "#80ed99",
  ember: "#f77f00",
  tide: "#4ea8de",
  gloom: "#6a4c93",
};

export default function BiomeDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const island = useGameStore((state) => state.island);

  // Find the tile by ID
  const tile = island.tiles.find((t) => t.id === id);

  // If tile doesn't exist or has no biome, show error
  if (!tile || !tile.biome) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </Pressable>
          <Text style={styles.title}>Error</Text>
        </View>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>This tile has no biome!</Text>
        </View>
      </View>
    );
  }

  const creature = BIOME_CREATURES[tile.biome];
  const biomeColor = BIOME_COLORS[tile.biome];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: biomeColor }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back to Island</Text>
        </Pressable>
        <Text style={styles.title}>{tile.biome.charAt(0).toUpperCase() + tile.biome.slice(1)} Biome</Text>
      </View>

      {/* Creature Display */}
      <View style={styles.content}>
        <View style={[styles.creatureCard, { borderColor: biomeColor }]}>
          <Text style={styles.creatureEmoji}>{creature.emoji}</Text>
          <Text style={styles.creatureName}>{creature.name}</Text>
          
          <View style={[styles.rarityBadge, { backgroundColor: biomeColor }]}>
            <Text style={styles.rarityText}>{creature.rarity}</Text>
          </View>

          <Text style={styles.creatureDescription}>{creature.description}</Text>
        </View>


        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <Pressable 
            style={[styles.actionButton, { backgroundColor: biomeColor }]}
            onPress={() => alert("Feed feature coming soon!")}
          >
            <Text style={styles.actionButtonText}>🍖 Feed</Text>
          </Pressable>
          
          <Pressable 
            style={[styles.actionButton, { backgroundColor: biomeColor }]}
            onPress={() => alert("Play feature coming soon!")}
          >
            <Text style={styles.actionButtonText}>🎮 Play</Text>
          </Pressable>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          💡 Each biome has unique creatures to discover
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
    padding: 16,
    paddingTop: 40,
    borderBottomWidth: 2,
    borderBottomColor: "#a4ac86",
  },
  backButton: {
    padding: 8,
    marginBottom: 8,
  },
  backText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  creatureCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  creatureEmoji: {
    fontSize: 80,
    marginBottom: 16,
  },
  creatureName: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#000",
  },
  rarityBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
  },
  rarityText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#000",
  },
  creatureDescription: {
    fontSize: 16,
    textAlign: "center",
    color: "#555",
    lineHeight: 24,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#e9edc9",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  statItem: {
    alignItems: "center",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  footer: {
    alignItems: "center",
    padding: 16,
    backgroundColor: "#e9edc9",
  },
  footerText: {
    fontSize: 12,
    color: "#666",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: 18,
    color: "#666",
  },
});