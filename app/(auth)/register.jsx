import { StyleSheet, Text } from "react-native";

import { Link } from "expo-router";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import ThemedButton from "../../components/ThemedButton";
import Spacer from "../../components/Spacer";

const Register = () => {
  const handleSubmit = () => {
    console.log("Register button clicked for submission");
  };

  return (
    <ThemedView style={styles.container}>
      <Spacer></Spacer>
      <ThemedText title={true} style={styles.title}>
        Register your account
      </ThemedText>

      <Spacer height={100}></Spacer>

      <ThemedButton onPress={handleSubmit}>
        <Text style={styles.buttonText}>Register</Text>
      </ThemedButton>

      <Spacer height={100}></Spacer>

      <Link href="/login">
        <ThemedText style={{ textAlign: "center" }}>Login</ThemedText>
      </Link>
    </ThemedView>
  );
};

export default Register;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    textAlign: "center",
    fontSize: 18,
    marginBottom: 30,
  },
  buttonText: {
    textAlign: "center",
    color: "white",
  },
});
