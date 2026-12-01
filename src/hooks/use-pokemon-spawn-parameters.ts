import { useAuth } from "@/hooks/use-auth";
import { useWeather } from "@/hooks/use-weather";
import { PokemonSpawnParameters } from "@/models/pokemon-spawn-parameters";

export function usePokemonSpawnParameters():
  | PokemonSpawnParameters
  | undefined {
  const { user } = useAuth();

  const { state } =
    useWeather(user?.address);

  if (
    !user ||
    state.status !== "success"
  ) {
    return undefined;
  }

  return {
    userId: user.uid,
    weather: state.weather,
  };
}
