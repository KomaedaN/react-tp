import { Pokemon } from "@/models/pokemon-api";
import { fetchPokemon } from "@/services/pokeapi-service";
import { useEffect, useState } from "react";
import { Button, Image, StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";

export default function HomeScreen() {
  const [pokemon, setPokemon] = useState<Pokemon>();

  return (
    <View style={styles.container}>
      <Link href="/pokedex">Pokedex</Link>
      <Link href="/encounter">Capturer un Pokemon</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  sprite: {
    width: 120,
    height: 120,
  },
});
