import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Button,
  TextInput,
} from "react-native";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Pokemon } from "@/models/pokemon-api";
import { fetchPokemonByType } from "@/services/pokeapi-service";
import { PokemonCard } from "@/components/pokemon/pokemon-card";

export default function Encouter() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  useEffect(() => {
    fetchPokemonByType("water")
      .then(setPokemon)
      .catch((error) =>
        console.log(error("Erreur lors du chargement: ", error)),
      );
  }, []);
  return (
    <View style={styles.page}>
      {pokemon ? (
        <PokemonCard pokemons={pokemon} />
      ) : (
        <Text>Chargement...</Text>
      )}
      <Link href="/">Accueil</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 16 },
});
