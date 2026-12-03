import { useState } from "react";
import { Button, Keyboard, StyleSheet, Text, TextInput, TouchableWithoutFeedback, View } from "react-native";

export default function Bmi() {
    const [weight, setWeight] = useState('70');
    const [height, setHeight] = useState('170');
    const [bmi, setBmi] = useState('24.22');
    const [description, setDescription] = useState('Normal');

    const onPressButton = () => {
        Keyboard.dismiss();

        const w = parseFloat(weight);
        const h = parseFloat(height);

        if (!isNaN(w) && !isNaN(h) && h > 0) {
            const output = w / ((h / 100) * (h / 100));
            setBmi(output.toFixed(2));

            let desc = "";
            if (output < 18.5) {
                desc = "Underweight";
            } else if (output >= 18.5 && output <= 24.99) {
                desc = "Normal";
            } else if (output >= 25 && output <= 29.99) {
                desc = "Overweight";
            } else if (output >= 30 && output <= 34.99) {
                desc = "Obese";
            } else {
                desc = "Extremely Obese";
            }
            setDescription(desc);
        }
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <View>
                {/* ชื่อ-นามสกุล และ รหัสนักศึกษา ตามโจทย์ Quiz 1 */}
                <View style={styles.headerContainer}>
                    <Text style={styles.headerText}>ธีรภัทร คำฟอง</Text>
                    <Text style={styles.headerText}>67122420026</Text>
                </View>

                {/* แถวที่ 1 */}
                <View style={styles.card}>
                    <Text style={styles.label}>Weight (kg.)</Text>
                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        returnKeyType="done"
                        placeholder="Input your weight"
                        value={weight}
                        onChangeText={(newWeight) => setWeight(newWeight)}
                    />
                </View>

                {/* แถวที่ 2 */}
                <View style={styles.card}>
                    <Text style={styles.label}>Height (cm.)</Text>
                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        returnKeyType="done"
                        placeholder="Input your height"
                        value={height}
                        onChangeText={(newHeight) => setHeight(newHeight)}
                    />
                </View>

                {/* แถวที่ 3 */}
                <View style={styles.row}>
                    <View style={styles.box}>
                        <Text style={styles.resultText}>{bmi}</Text>
                    </View>
                    <View style={styles.box}>
                        <Text style={styles.resultText}>{description}</Text>
                    </View>
                </View>

                {/* แถวที่ 4 */}
                <Button title="Calculate" onPress={onPressButton} />
            </View>
        </TouchableWithoutFeedback>
    );
}

const styles = StyleSheet.create({
    headerContainer: {
        marginBottom: 10,
        paddingHorizontal: 5,
    },
    headerText: {
        fontSize: 22,
        color: "#333",
    },
    card: {
        backgroundColor: "white",
        padding: 20,
        marginVertical: 10,
        borderRadius: 10,
        height: 120,
        justifyContent: "space-around",
    },
    label: {
        fontSize: 18,
    },
    input: {
        fontSize: 18,
    },
    row: {
        flexDirection: "row",
        marginVertical: 10,
    },
    box: {
        backgroundColor: "white",
        flex: 1,
        borderRadius: 10,
        height: 100,
        justifyContent: "center",
        alignItems: "center",
        marginHorizontal: 5,
    },
    resultText: {
        fontSize: 24,
        textAlign: "center",
    },
});