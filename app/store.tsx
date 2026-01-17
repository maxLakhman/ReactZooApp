import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { BiomeType } from "../src/game/island";
import { useGameStore } from "../src/state/useGameStore";

type BiomeItem = {
  type: BiomeType;
  name: string;
  price: number;
  emoji: string;
  description: string;
};

const BIOME_SHOP_ITEMS: BiomeItem[] = [
  {
    type: "meadow",
    name: "Meadow",
    price: 10,
    emoji: "🌱",
    description: "Lush grasslands perfect for creatures",
  },
  {
    type: "ember",
    name: "Ember",
    price: 20,
    emoji: "🔥",
    description: "Volcanic terrain with fiery energy",
  },
  {
    type: "tide",
    name: "Tide",
    price: 15,
    emoji: "🌊",
    description: "Coastal waters teeming with life",
  },
  {
    type: "gloom",
    name: "Gloom",
    price: 25,
    emoji: "🌑",
    description: "Mysterious shadowy realm",
  },
];

export default function StoreScreen() {
  const router = useRouter();
  const addRandomBiome = useGameStore((state) => state.addRandomBiome);
  const addMeadowBiome = useGameStore((state) => state.addMeadowBiome);
  const addTideBiome = useGameStore((state) => state.addTideBiome);
  const addEmberBiome = useGameStore((state) => state.addEmberBiome);
  const addGloomBiome = useGameStore((state) => state.addGloomBiome);

  const handlePurchase = (biome: BiomeType) => {

    //Add the selected biome to the first available tile. It goes from here to useGameStore
    if (biome == "meadow") {
      router.push({ pathname: "/SelectTileScreen" , params: { biome: "meadow" }});
      //addMeadowBiome();
    } else if (biome == "tide") {
      router.push({ pathname: "/SelectTileScreen" , params: { biome: "tide" }});
      //addTideBiome();
    } else if (biome == "ember") {
      router.push({ pathname: "/SelectTileScreen" , params: { biome: "ember" }});
      //addEmberBiome();
    } else if (biome == "gloom") {
      router.push({ pathname: "/SelectTileScreen" , params: { biome: "gloom" }});
      //addGloomBiome();
    } else {
       addRandomBiome();
    }
    
    // Show confirmation or navigate back
    alert(`Purchased ${biome} biome!`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>Biome Store</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {BIOME_SHOP_ITEMS.map((item) => (
          <View key={item.type} style={styles.shopItem}>
            <View style={styles.itemInfo}>
              <Text style={styles.emoji}>{item.emoji}</Text>
              <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemDescription}>{item.description}</Text>
              </View>
            </View>
            
            <Pressable
              style={styles.buyButton}
              onPress={() => handlePurchase(item.type)}
            >
              <Text style={styles.buyButtonText}>Buy</Text>
              <Text style={styles.priceText}>{item.price} 💎</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e9edc9",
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
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  shopItem: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  emoji: {
    fontSize: 40,
    marginRight: 16,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 14,
    color: "#666",
  },
  buyButton: {
    backgroundColor: "#f4a261",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  buyButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  priceText: {
    fontSize: 14,
    marginTop: 2,
    color: "#000",
  },
});