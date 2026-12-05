import { useCallback, useEffect, useState } from "react";

import { Weather } from "@/models/weather";
import { getCurrentCoordinates } from "@/services/location-service";
import { fetchWeather, geocodeAddress } from "@/services/weather-service";
import { getRandomTypeForWeather } from "@/models/pokemon-spawn-parameters";
import { Pokemon } from "@/models/pokemon-api";
import { useAuth } from "./use-auth";
import { addCapturedPokemon } from "@/services/pokemon-db-service";

export type WeatherState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; weather: Weather; type: string };

export function useWeather(address?: string) {
  const [state, setState] = useState<WeatherState>({
    status: "loading",
  });

  const load = useCallback(async () => {
    setState({ status: "loading" });

    try {
      // Première tentative : position actuelle.
      let coordinates = await getCurrentCoordinates();

      // Deuxième tentative : adresse du profil.
      if (!coordinates && address?.trim()) {
        coordinates = await geocodeAddress(address.trim());
      }

      if (!coordinates) {
        throw new Error("Impossible de déterminer votre position.");
      }

      const weather = await fetchWeather(coordinates);
      const type = getRandomTypeForWeather(weather);
      setState({
        status: "success",
        weather,
        type,
      });
    } catch (error) {
      setState({
        status: "error",
        message:
          error instanceof Error
            ? error.message
            : "Impossible de charger la météo.",
      });
    }
  }, [address]);

  useEffect(() => {
    load();
  }, [load]);

  return {
    state,
    reload: load,
  };
}

export function useCapturePokemon() {
  const { user } = useAuth();

  async function capture(pokemon: Pokemon) {
    if (!user) return;

    try {
      await addCapturedPokemon(user.uid, pokemon.number, pokemon.name);
    } catch (error) {
      console.error("Erreur capture :", error);
    }
  }

  return { capture };
}
