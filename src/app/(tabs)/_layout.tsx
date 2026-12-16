import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet } from "react-native";
import { Tabs } from "expo-router";

const ACTIVE = "#FFD43B";
const INACTIVE = "#8C90B4";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: ACTIVE,
        tabBarInactiveTintColor: INACTIVE,
        headerTintColor: "#FFFFFF",
        headerStyle: styles.bar,
        tabBarStyle: [styles.bar, styles.tabBar],
      }}
    >
      <Tabs.Screen name="index" options={{ href: null }} />

      <Tabs.Screen
        name="weather"
        options={{
          title: "Météo",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="partly-sunny-outline"
              size={size}
              color={focused ? ACTIVE : INACTIVE}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="pokedex"
        options={{
          title: "Pokédex",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="book-outline"
              size={size}
              color={focused ? ACTIVE : INACTIVE}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="captured"
        options={{
          title: "Mes Pokémon",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="albums-outline"
              size={size}
              color={focused ? ACTIVE : INACTIVE}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: "Compte",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="person-outline"
              size={size}
              color={focused ? ACTIVE : INACTIVE}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    elevation: 0,
    shadowOpacity: 0,
  },
  tabBar: {
    borderTopWidth: 0,
  },
});
