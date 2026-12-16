import { useCallback, useEffect, useState } from "react";
import { Pokemon, uniqueByNumber } from "@/models/pokemon-api";
import { AsyncState, toErrorMessage } from "@/models/async-state";
import { Weather } from "@/models/weather";
import { getRandomTypeForWeather } from "@/models/pokemon-spawn-parameters";
import { fetchPokemonByType } from "@/services/pokeapi-service";

const SPAWN_COUNT = 4;

export function useSpawnPokemons(weather?: Weather) {
  const [state, setState] = useState<AsyncState<Pokemon[]>>({
    status: "loading",
  });

  const spawn = useCallback(() => {
    if (!weather) return;
    const requests = Array.from({ length: SPAWN_COUNT }, () =>
      fetchPokemonByType(getRandomTypeForWeather(weather), 1),
    );
    Promise.all(requests)
      .then((results) =>
        setState({ status: "success", data: uniqueByNumber(results.flat()) }),
      )
      .catch((error) =>
        setState({
          status: "error",
          message: toErrorMessage(error, "Erreur lors du chargement."),
        }),
      );
  }, [weather]);

  useEffect(() => {
    spawn();
  }, [spawn]);

  function respawn() {
    setState({ status: "loading" });
    spawn();
  }

  return { state, respawn };
}
