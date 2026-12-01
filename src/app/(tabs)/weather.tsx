import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useAuth } from "@/hooks/use-auth";
import { useWeather } from "@/hooks/use-weather";

export default function WeatherScreen() {
  const { user } = useAuth();
  const { state, reload } =
    useWeather(user?.address);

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

        <Pressable
          onPress={reload}
          style={styles.button}
        >
          <Text>Réessayer</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Météo actuelle
      </Text>

      <Text>
        Température : {state.weather.temperature} °C
      </Text>

      <Text>
        Précipitations : {state.weather.precipitation} mm
      </Text>

      <Text>
        Condition : {state.weather.condition}
      </Text>

      <Text>
        Vent : {state.weather.wind} km/h
      </Text>

      <Pressable
        onPress={reload}
        style={styles.button}
      >
        <Text>Actualiser</Text>
      </Pressable>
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
    fontSize: 26,
    fontWeight: "800",
  },
  button: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
    alignItems: "center",
  },
});