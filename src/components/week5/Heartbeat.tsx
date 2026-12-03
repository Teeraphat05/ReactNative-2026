import { FontAwesome } from "@expo/vector-icons";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function Heartbeat() {
    const [love, setLove] = useState(0);

    const onPressHeart = () => {
        setLove(love + 1);
    };

    return (
        <View>
            <View style={{ flexDirection: "row", padding: 20, justifyContent: "space-around", alignItems: "center" }}>
                <TouchableOpacity onPress={onPressHeart}>
                    <FontAwesome name="heart" size={40} color="orange" />
                </TouchableOpacity>
                <Text style={{ fontSize: 40 }}>{love}</Text>
            </View>
        </View>
    );
}