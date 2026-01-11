import { StyleSheet, View } from "react-native";
import { Island } from "../game/island";
import IslandTileView from "./IslandTileView";

type Props = {
  island: Island;
};

export default function IslandGrid({ island }: Props) {
  return (
    <View style={styles.grid}>
      {island.tiles.map((tile) => (
        <IslandTileView key={tile.id} tile={tile} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignSelf: "center",
    marginTop: 40,
  },
});
