import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";

const ACTIVE = "#0B7A70";
const INACTIVE = "#8C90B4";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: ACTIVE,
        tabBarInactiveTintColor: INACTIVE,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Accueil",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="home-outline"
              size={size}
              color={focused ? ACTIVE : INACTIVE}
            />
          ),
        }}
      />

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
