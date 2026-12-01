import { Pokemon } from "@/models/pokemon-api";
import { fetchPokemon } from "@/services/pokeapi-service";
import { useEffect, useState } from "react";
import {
  Button,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Link } from "expo-router";

export default function HomeScreen() {
  const [pokemon, setPokemon] = useState<Pokemon>();

  useEffect(() => {
    fetchPokemon(717)
      .then((data) => {
        setPokemon(data);
      })
      .catch((error) => {
        console.error(
          "Erreur lors du chargement du Pokémon :",
          error,
        );
      });
  }, []);

  return (
    <View style={styles.container}>
      <Text>
        {pokemon
          ? `Bonjour ${pokemon.name}`
          : "Chargement..."}
      </Text>

      <Image
        style={styles.sprite}
        source={{
          uri:
            pokemon?.animatedSprite ??
            pokemon?.sprite,
        }}
      />

      <Button
        title="Tester"
        onPress={() => {
          console.log("Test Pokémon");
        }}
      />

      <Link href="/pokedex">
        Pokedex
      </Link>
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