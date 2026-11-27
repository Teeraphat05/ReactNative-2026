import { Button, StyleSheet, TextInput, View } from 'react-native';

export default function Signup() {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Input ID"
      />
      <TextInput
        style={styles.input}
        placeholder="Input email"
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Input address"
      />
      <View style={styles.buttonContainer}>
        <Button
          title="Sign Up"
          color="#d9534f"
          onPress={() => alert('Sign Up Pressed!')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  input: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 6,
    marginBottom: 15,
    fontSize: 16,
  },
  buttonContainer: {
    marginTop: 10,
  },
});