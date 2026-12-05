import { Link, router } from "expo-router";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { PokemonCard } from "@/components/pokemon/pokemon-card";
import { useCapturedPokemons } from "@/hooks/use-captured-pokemons";

export default function CapturedScreen() {
  const { pokemons, loading } = useCapturedPokemons();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    );
  }

  if (pokemons.length === 0) {
    return (
      <View style={styles.center}>
        <Text>{"Tu n'as encore capturé aucun Pokémon."}</Text>

        <Link href="/weather" asChild>
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>Aller capturer des Pokémon</Text>
          </Pressable>
        </Link>
      </View>
    );
  }

  return (
    <View style={styles.page}>
      <Text style={styles.title}>Mes Pokémon ({pokemons.length})</Text>
      <PokemonCard
        pokemons={pokemons}
        col={2}
        onPressPokemon={(pokemon) =>
          router.push({
            pathname: "/pokemon/[id]",
            params: { id: pokemon.number },
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 16, gap: 12 },
  title: { fontSize: 24, fontWeight: "800" },
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: "#0B7A70",
  },
  buttonText: { color: "#fff", fontWeight: "700" },
});
