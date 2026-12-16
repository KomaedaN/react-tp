import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Image } from "expo-image";

import { useAuth } from "@/hooks/use-auth";
import { useWeather } from "@/hooks/use-weather";
import { PokemonCard } from "@/components/pokemon/pokemon-card";
import { CaptureAnimation } from "@/components/pokemon/capture-animation";
import { useSpawnPokemons } from "@/hooks/use-pokemon-spawn-parameters";
import { useCapturePokemon } from "@/hooks/use-capture-pokemon";
import { useColumns } from "@/hooks/use-columns";
import { useCapturedIds } from "@/hooks/use-captured-ids";
import { StateMessage } from "@/components/ui/state-message";
import { getWeatherBackground } from "@/models/weather-background";
import { getTypesForWeather } from "@/models/pokemon-spawn-parameters";
import { TypeBadge } from "@/components/type/type-badge";

export default function WeatherScreen() {
  const { user } = useAuth();
  const { state, reload } = useWeather(user?.address);
  const { state: spawn, respawn } = useSpawnPokemons(
    state.status === "success" ? state.weather : undefined,
  );
  const { capture, feedback, capturedPokemon, dismiss } = useCapturePokemon();
  const columns = useColumns();
  const capturedIds = useCapturedIds();
  if (state.status === "loading") {
    return (
      <View style={styles.container}>
        <ActivityIndicator />
        <Text>Chargement de la météo...</Text>
      </View>
    );
  }

  if (state.status === "error") {
    return (
      <View style={styles.container}>
        <Text>{state.message}</Text>

        <Pressable onPress={reload} style={styles.button}>
          <Text>Réessayer</Text>
        </Pressable>
      </View>
    );
  }

  const background = getWeatherBackground(state.weather.condition);
  const hasBackground = background !== undefined;

  return (
    <View style={styles.container}>
      {hasBackground && (
        <Image
          source={background}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          contentPosition={state.weather.condition === "sunny" ? "top" : "center"}
        />
      )}
      {hasBackground && <View style={styles.overlay} />}

      <Text style={[styles.title, hasBackground && styles.light]}>
        Pokémon du climat : {state.weather.condition}
      </Text>

      <View style={styles.types}>
        {getTypesForWeather(state.weather).map((type) => (
          <TypeBadge key={type} type={type} />
        ))}
      </View>

      <View style={styles.actions}>
        <Pressable onPress={reload} style={[styles.button, styles.action, styles.weatherButton]}>
          <Text style={styles.light}>Actualiser la météo</Text>
        </Pressable>

        <Pressable onPress={respawn} style={[styles.button, styles.action, styles.pokemonButton]}>
          <Text style={styles.light}>Nouveaux Pokémon</Text>
        </Pressable>
      </View>

      {feedback.status !== "idle" && (
        <Text style={feedback.status === "error" ? styles.error : styles.success}>
          {feedback.message}
        </Text>
      )}

      {spawn.status === "success" ? (
        <PokemonCard
          pokemons={spawn.data}
          col={columns}
          onPressPokemon={capture}
          textColor={hasBackground ? "#fff" : undefined}
          capturedIds={capturedIds}
        />
      ) : (
        <StateMessage
          loading={spawn.status === "loading"}
          message={spawn.status === "error" ? spawn.message : undefined}
          onRetry={spawn.status === "error" ? respawn : undefined}
        />
      )}

      {capturedPokemon && (
        <CaptureAnimation pokemon={capturedPokemon} onValidate={dismiss} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    gap: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "800",
  },
  button: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
    alignItems: "center",
  },
  types: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
  },
  action: {
    flex: 1,
  },
  overlay: {
    position: "absolute",
    inset: 0,
    backgroundColor: "rgba(0, 0, 0, 0.55)",
  },
  light: {
    color: "#fff",
  },
  weatherButton: {
    borderColor: "#2563EB",
    backgroundColor: "rgba(37, 99, 235, 0.7)",
  },
  pokemonButton: {
    borderColor: "#DC2626",
    backgroundColor: "rgba(220, 38, 38, 0.7)",
  },
  success: {
    color: "#0B7A70",
    fontWeight: "600",
  },
  error: {
    color: "#b42318",
    fontWeight: "600",
  },
});
