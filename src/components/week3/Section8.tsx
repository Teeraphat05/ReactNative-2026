import React from "react";
import { Button, Text, View } from "react-native";

export default function Section8() {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 15,
      }}
    >
      <View style={{ flexDirection: "column" }}>
        <Text style={{ fontSize: 12, color: "gray" }}>Price</Text>
        <Text style={{ fontSize: 20, color: "#E5634D", fontWeight: "bold" }}>
          $399.99
        </Text>
        <Text style={{ fontSize: 12, color: "gray" }}>AVG/Night</Text>
      </View>
      <View>
        <Button title="Book Now" color="#E5634D" />
      </View>
    </View>
  );
}