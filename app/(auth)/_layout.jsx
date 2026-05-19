import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

const _layout = () => {
  return (
    <>
      <StatusBar value="auto"></StatusBar>
      <Stack screenOptions={{ headerShown: false, animation: "none" }}></Stack>
    </>
  );
};

export default _layout;
