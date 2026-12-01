import {
  weatherCodeToCondition,
  Weather,
} from "@/models/weather";

import { Coordinates } from "@/services/location-service";

const WEATHER_URL = process.env.EXPO_PUBLIC_WEATHER_API ; //https://api.open-meteo.com/v1/forecast
const GEOCODING_URL =
  "https://geocoding-api.open-meteo.com/v1/search";

type WeatherResponse = {
  current: {
    temperature_2m: number;
    precipitation: number;
    weather_code: number;
    wind_speed_10m: number;
  };
};

type GeocodingResponse = {
  results?: Array<{
    latitude: number;
    longitude: number;
  }>;
};

function toWeather(response: WeatherResponse): Weather {
  return {
    temperature: response.current.temperature_2m,
    precipitation: response.current.precipitation,
    condition: weatherCodeToCondition(
      response.current.weather_code,
    ),
    wind: response.current.wind_speed_10m,
  };
}

export async function fetchWeather(
  coordinates: Coordinates,
): Promise<Weather> {
  const params = new URLSearchParams({
    latitude: String(coordinates.latitude),
    longitude: String(coordinates.longitude),
    current:
      "temperature_2m,precipitation,weather_code,wind_speed_10m",
    temperature_unit: "celsius",
    precipitation_unit: "mm",
    wind_speed_unit: "kmh",
    timezone: "auto",
  });

  const response = await fetch(
    `${WEATHER_URL}?${params.toString()}`,
  );

  if (!response.ok) {
    throw new Error(
      `Erreur météo HTTP ${response.status}`,
    );
  }

  const data: WeatherResponse = await response.json();

  return toWeather(data);
}

export async function geocodeAddress(
  address: string,
): Promise<Coordinates | undefined> {
  const params = new URLSearchParams({
    name: address,
    count: "1",
    language: "fr",
    format: "json",
  });

  const response = await fetch(
    `${GEOCODING_URL}?${params.toString()}`,
  );

  if (!response.ok) {
    throw new Error(
      `Erreur géocodage HTTP ${response.status}`,
    );
  }

  const data: GeocodingResponse =
    await response.json();

  const result = data.results?.[0];

  if (!result) {
    return undefined;
  }

  return {
    latitude: result.latitude,
    longitude: result.longitude,
  };
}
