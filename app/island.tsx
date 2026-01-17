import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Dimensions, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import ResourceCounter from "../src/components/ResourceCounter";
import StoreButton from "../src/components/StoreButton";
import { useEssenceCollectionNow } from "../src/state/useEssenceCollection";
import { useGameStore } from "../src/state/useGameStore";
import IslandGrid from "../src/ui/IslandGrid";

const { width, height } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';

export default function IslandScreen() {
  const island = useGameStore((state) => state.island);
  const essence = useGameStore((state) => state.essence);
  const router = useRouter();
  
  // Enable the collection hook
  useEssenceCollectionNow();

  // Add debug logging to see if component is rendering and essence is changing
  useEffect(() => {
    console.log("🏝️ IslandScreen mounted");
    console.log("Current essence:", essence);
  }, []);

  useEffect(() => {
    console.log("💎 Essence changed:", essence);
  }, [essence]);

  return (
    <View style={styles.container}>
      {/* Resource Counter at top */}
      <ResourceCounter />

      {/* Island Grid - centered */}
      <View style={styles.gridContainer}>
        <IslandGrid island={island} />
      </View>

      {/* Home button - bottom left */}
      <View style={styles.homeButtonContainer}>
        <Pressable 
          style={styles.homeButton} 
          onPress={() => router.push("/")}
        >
          <Text style={styles.homeButtonText}>🏠 Home</Text>
        </Pressable>
      </View>

      {/* Store button - bottom right */}
      <View style={styles.storeButtonContainer}>
        <StoreButton />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1faee",
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  gridContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  homeButtonContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
  },
  storeButtonContainer: {
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  homeButton: {
    backgroundColor: "#80ed99",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  homeButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
});