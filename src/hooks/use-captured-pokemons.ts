import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

import { useAuth } from "@/hooks/use-auth";
import { AsyncState, toErrorMessage } from "@/models/async-state";
import { Pokemon } from "@/models/pokemon-api";
import { fetchPokemon } from "@/services/pokeapi-service";
import { subscribeToCapturedPokemons } from "@/services/pokemon-db-service";

export function useCapturedPokemons() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [state, setState] = useState<AsyncState<Pokemon[]>>({
    status: "loading",
  });
  const [attempt, setAttempt] = useState(0);

  useFocusEffect(
    useCallback(() => {
      if (!uid) return;

      let cancelled = false;
      let lastUpdate = attempt;

      function showError(error: unknown) {
        if (cancelled) return;
        setState({
          status: "error",
          message: toErrorMessage(error, "Impossible de charger tes Pokémon."),
        });
      }

      const unsubscribe = subscribeToCapturedPokemons(
        uid,
        (captured) => {
          const update = ++lastUpdate;
          Promise.all(
            captured.map(async (c) => ({
              ...(await fetchPokemon(c.pokemon_id)),
              description: c.description,
            })),
          )
            .then((pokemons) => {
              if (!cancelled && update === lastUpdate) {
                setState({ status: "success", data: pokemons });
              }
            })
            .catch(showError);
        },
        showError,
      );

      return () => {
        cancelled = true;
        unsubscribe();
      };
    }, [uid, attempt]),
  );

  function reload() {
    setState({ status: "loading" });
    setAttempt((current) => current + 1);
  }

  return { state, reload };
}
