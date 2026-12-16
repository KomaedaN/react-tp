import { useEffect, useState } from "react";

import { AsyncState, toErrorMessage } from "@/models/async-state";
import { Pokemon } from "@/models/pokemon-api";
import { fetchPokemonByType } from "@/services/pokeapi-service";

export function useEncounter(type: string) {
  const [state, setState] = useState<AsyncState<Pokemon[]>>({
    status: "loading",
  });

  useEffect(() => {
    let cancelled = false;

    fetchPokemonByType(type)
      .then((pokemons) => {
        if (!cancelled) setState({ status: "success", data: pokemons });
      })
      .catch((error) => {
        if (!cancelled) {
          setState({
            status: "error",
            message: toErrorMessage(error, "Erreur lors du chargement."),
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [type]);

  return { state };
}
