import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Button,
  TextInput,
} from "react-native";
import { TypeBadge } from "@/components/type-badge";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Pokemon } from "@/models/pokemon-api";
import { fetchPokemonByType } from "@/services/pokeapi-service";

export default function Encouter() {
  const [pokemon, setPokemon] = useState<Pokemon>();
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
        <View style={styles.card}>
          <Image
            style={styles.sprite}
            source={{ uri: pokemon.animatedSprite ?? pokemon.sprite }}
          />
          <Text>#{pokemon.number}</Text>
          <View style={styles.types}>
            <TypeBadge type={pokemon.type1} />
            {pokemon.type2 && <TypeBadge type={pokemon.type2} />}
          </View>
          <Text numberOfLines={1}>{pokemon.name}</Text>
        </View>
      ) : (
        <Text>Chargement...</Text>
      )}
      <Link href="/">Accueil</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 16 },
  ligne: { flexDirection: "row", alignItems: "center", gap: 12 },
  sprite: { width: 64, height: 64, resizeMode: "contain" },
  pagination: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cellule: {
    width: "33.33%",
    padding: 4,
  },
  card: {
    alignItems: "center",
    padding: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  selecteur: { flexDirection: "row", alignItems: "center", gap: 6 },
  input: {
    minWidth: 48,
    padding: 6,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    textAlign: "center",
  },
  types: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 4,
    marginVertical: 4,
  },
});
