import { Weather, WeatherCondition } from "@/models/weather";

export type PokemonSpawnParameters = {
  userId: string;
  weather: Weather;
};

const TYPES_BY_WEATHER: Record<WeatherCondition, string[]> = {
  sunny: ["fire", "grass", "ground", "bug"],
  cloudy: ["normal", "fairy", "fighting", "poison"],
  foggy: ["ghost", "dark", "psychic"],
  rainy: ["water", "electric", "bug"],
  snowy: ["ice", "steel", "rock"],
  stormy: ["electric", "flying", "dragon"],
  unknown: ["normal"],
};

export function getTypesForWeather(weather: Weather): string[] {
  return TYPES_BY_WEATHER[weather.condition];
}

export function getRandomTypeForWeather(weather: Weather): string {
  const types = getTypesForWeather(weather);
  return types[Math.floor(Math.random() * types.length)];
}
