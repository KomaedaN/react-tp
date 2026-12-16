import { Stack } from "expo-router";

import { AuthProvider } from "@/context/auth-context";
import { useAuth } from "@/hooks/use-auth";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}

function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    // Pour l'instant, on ne montre rien pendant
    // que Firebase vérifie la session.
    return null;
  }

  return (
    <Stack>
      {/* Routes accessibles uniquement si connecté */}
      <Stack.Protected guard={!!user}>
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
            title: "Accueil",
          }}
        />

        <Stack.Screen
          name="pokemon/[id]"
          options={{
            title: "Pokémon",
          }}
        />

        <Stack.Screen name="encounter/index" options={{ title: "Rencontre" }} />
      </Stack.Protected>

      {/* Routes accessibles uniquement si déconnecté */}
      <Stack.Protected guard={!user}>
        <Stack.Screen
          name="(auth)/sign-in"
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="(auth)/sign-up"
          options={{
            headerShown: false,
          }}
        />
      </Stack.Protected>
    </Stack>
  );
}