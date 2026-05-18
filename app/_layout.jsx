import { Stack } from "expo-router";
import { StyleSheet, Text, useColorScheme, View } from "react-native";

import { Colors } from "../constant/Colors";
import { StatusBar } from "expo-status-bar";

const RootLayout = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;
  return (
    <>
      <StatusBar value="auto"></StatusBar>

      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.navBackground },
          headerTintColor: theme.title,
        }}
        styles={{ margin: "50px" }}
      >
        <Stack.Screen name="index" options={{ title: "Home" }}></Stack.Screen>
        <Stack.Screen name="about" options={{ title: "About" }}></Stack.Screen>
        <Stack.Screen
          name="contact"
          options={{ title: "Contact" }}
        ></Stack.Screen>
      </Stack>
    </>
  );
};

export default RootLayout;

const styles = StyleSheet.create({});
