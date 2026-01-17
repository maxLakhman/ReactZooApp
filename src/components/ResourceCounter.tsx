import { StyleSheet, Text, View } from "react-native";
import { useGameStore } from "../state/useGameStore";

export default function ResourceCounter() {
  const essence = useGameStore((state) => state.essence);

  const essenceTypes = [
    { type: "meadow", emoji: "🌿", color: "#80ed99", label: "Meadow" },
    { type: "ember", emoji: "🔥", color: "#f77f00", label: "Ember" },
    { type: "tide", emoji: "💧", color: "#4ea8de", label: "Tide" },
    { type: "gloom", emoji: "🌑", color: "#6a4c93", label: "Gloom" },
  ] as const;

  return (
    <View style={styles.container}>
      {essenceTypes.map((resource) => {
        const amount = essence[resource.type] || 0;
        return (
          <View
            key={resource.type}
            style={[styles.resourceCard, { backgroundColor: resource.color }]}
          >
            <Text style={styles.emoji}>{resource.emoji}</Text>
            <Text style={styles.amount}>{amount}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    padding: 12,
    paddingHorizontal: 16,
    alignSelf: 'center',
    justifyContent: 'center',
  },
  resourceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 8,
    gap: 4,
  },
  emoji: {
    fontSize: 16,
  },
  amount: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#fff",
  },
});