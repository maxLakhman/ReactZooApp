import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function BiomeScreen() {
  const { id } = useLocalSearchParams();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Biome: {id}</Text>
    </View>
  );
}
