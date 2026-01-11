import { StyleSheet, View } from "react-native";
import { useGameStore } from "../src/state/useGameStore";
import IslandGrid from "../src/ui/IslandGrid";

export default function IslandScreen() {
  const island = useGameStore((s) => s.island);

  return (
    <View style={styles.container}>
      <IslandGrid island={island} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#8ecae6", // sky
  },
});

