import { useEffect, useState } from "react";

import { Weather } from "@/models/weather";
import { getCurrentCoordinates } from "@/services/location-service";
import { fetchWeather, geocodeAddress } from "@/services/weather-service";
import { getRandomTypeForWeather } from "@/models/pokemon-spawn-parameters";

export type WeatherState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; weather: Weather; type: string };

async function loadWeather(address?: string): Promise<WeatherState> {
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
    return {
      status: "success",
      weather,
      type,
    };
  } catch (error) {
    return {
      status: "error",
      message:
        error instanceof Error
          ? error.message
          : "Impossible de charger la météo.",
    };
  }
}

export function useWeather(address?: string) {
  const [state, setState] = useState<WeatherState>({
    status: "loading",
  });
  const [loadedAddress, setLoadedAddress] = useState(address);
  const [attempt, setAttempt] = useState(0);

  if (address !== loadedAddress) {
    setLoadedAddress(address);
    setState({ status: "loading" });
  }

  useEffect(() => {
    let cancelled = false;
    loadWeather(address).then((next) => {
      if (!cancelled) setState(next);
    });
    return () => {
      cancelled = true;
    };
  }, [address, attempt]);

  function reload() {
    setState({ status: "loading" });
    setAttempt((current) => current + 1);
  }

  return {
    state,
    reload,
  };
}
