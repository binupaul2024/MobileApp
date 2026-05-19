import { Tabs } from "expo-router";
import { useColorScheme } from "react-native";
import { Colors } from "../../constant/Colors";
import { Ionicons } from "@expo/vector-icons";

const DashboardLayout = () => {
  const colorTheme = useColorScheme();
  const theme = Colors[colorTheme] ?? Colors.light;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.navBackground,
          paddingTop: 10,
          height: 90,
        },
        tabBarActiveTintColor: theme.iconColorFocused,
        tabBarInactiveTintColor: theme.iconColor,
      }}
    >
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              size={24}
              name={focused ? "person" : "person-outline"}
              color={focused ? theme.iconColorFocused : theme.iconColor}
            ></Ionicons>
          ),
        }}
      ></Tabs.Screen>
      <Tabs.Screen
        name="books"
        options={{
          title: "Books",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              size={24}
              name={focused ? "book" : "book-outline"}
              color={focused ? theme.iconColorFocused : theme.iconColor}
            ></Ionicons>
          ),
        }}
      ></Tabs.Screen>
      <Tabs.Screen
        name="create"
        options={{
          title: "Create",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              size={24}
              name={focused ? "create" : "create-outline"}
              color={focused ? theme.iconColorFocused : theme.iconColor}
            ></Ionicons>
          ),
        }}
      ></Tabs.Screen>
    </Tabs>
  );
};

export default DashboardLayout;
