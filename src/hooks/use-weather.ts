import { useCallback, useEffect, useState } from "react";

import { Weather } from "@/models/weather";
import {
  getCurrentCoordinates,
} from "@/services/location-service";
import {
  fetchWeather,
  geocodeAddress,
} from "@/services/weather-service";

export type WeatherState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; weather: Weather };

export function useWeather(address?: string) {
  const [state, setState] = useState<WeatherState>({
    status: "loading",
  });

  const load = useCallback(async () => {
    setState({ status: "loading" });

    try {
      // Première tentative : position actuelle.
      let coordinates =
        await getCurrentCoordinates();

      // Deuxième tentative : adresse du profil.
      if (!coordinates && address?.trim()) {
        coordinates = await geocodeAddress(
          address.trim(),
        );
      }

      if (!coordinates) {
        throw new Error(
          "Impossible de déterminer votre position.",
        );
      }

      const weather =
        await fetchWeather(coordinates);

      setState({
        status: "success",
        weather,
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
