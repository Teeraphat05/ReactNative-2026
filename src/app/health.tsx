import Bmi from "@/components/week5/Bmi";
import Heartbeat from "@/components/week5/Heartbeat";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Health() {
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "lightblue" }}>
            <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
                <Bmi />
                <Heartbeat />
            </View>
        </SafeAreaView>
    );
}