import { StyleSheet, Pressable, Text } from "react-native";

import { Link } from "expo-router";
import ThemedView from "../../components/ThemedView";
import ThemedText from "../../components/ThemedText";
import ThemedButton from "../../components/ThemedButton";
import Spacer from "../../components/Spacer";

const Login = () => {
  const handleSubmit = () => {
    console.log("Login button clicked for submission");
  };

  return (
    <ThemedView style={styles.container}>
      <Spacer></Spacer>
      <ThemedText title={true} style={styles.title}>
        Login your account
      </ThemedText>

      <Spacer height={100}></Spacer>

      <ThemedButton onPress={handleSubmit}>
        <Text style={styles.buttonText}>Login</Text>
      </ThemedButton>

      <Spacer height={100}></Spacer>
      <Link href="/register">
        <ThemedText style={{ textAlign: "center" }}>Register</ThemedText>
      </Link>
      <Spacer></Spacer>
      <Link href="/">
        <ThemedText>Home</ThemedText>
      </Link>
    </ThemedView>
  );
};

export default Login;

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
