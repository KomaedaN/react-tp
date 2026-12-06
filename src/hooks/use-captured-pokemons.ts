import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

import { useAuth } from "@/hooks/use-auth";
import { Pokemon } from "@/models/pokemon-api";
import { fetchPokemon } from "@/services/pokeapi-service";
import { getCapturedPokemons } from "@/services/pokemon-db-service";

export function useCapturedPokemons() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  useFocusEffect(
    useCallback(() => {
      if (!uid) return;

      getCapturedPokemons(uid)
        .then((captured) =>
          Promise.all(
            captured.map(async (c) => ({
              ...(await fetchPokemon(c.pokemon_id)),
              description: c.description,
            })),
          ),
        )
        .then(setPokemons)
        .catch((error) => console.error("Erreur chargement des poke :", error))
        .finally(() => setLoading(false));
    }, [uid]),
  );

  return { pokemons, loading };
}
