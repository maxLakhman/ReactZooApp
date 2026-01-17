import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";

export default function StoreButton() {
  const router = useRouter();

  const onPress = () => {
    router.push("/store");
  };

  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>🏪 Store</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#f4a261",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
});