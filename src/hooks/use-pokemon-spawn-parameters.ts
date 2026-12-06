import { useCallback, useEffect, useState } from "react";
import { Pokemon } from "@/models/pokemon-api";
import { Weather } from "@/models/weather";
import { getRandomTypeForWeather } from "@/models/pokemon-spawn-parameters";
import { fetchPokemonByType } from "@/services/pokeapi-service";

const SPAWN_COUNT = 4;

export function useSpawnPokemons(weather?: Weather) {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  const spawn = useCallback(() => {
    if (!weather) return;
    const requests = Array.from({ length: SPAWN_COUNT }, () =>
      fetchPokemonByType(getRandomTypeForWeather(weather), 1),
    );
    Promise.all(requests)
      .then((results) => setPokemons(results.flat()))
      .catch((error) => console.log("Erreur lors du chargement: ", error));
  }, [weather]);

  useEffect(() => {
    spawn();
  }, [spawn]);

  return { pokemons, respawn: spawn };
}
