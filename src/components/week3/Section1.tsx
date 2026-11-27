import { Image, View } from "react-native";

export default function Section1() {
  return (
    <View style={{ flexDirection: "row" }}>
      <Image
        style={{ flex: 1, resizeMode: "cover", aspectRatio: 5 / 2 }}
        source={require("./room-6.jpg")}
      />
    </View>
  );
}