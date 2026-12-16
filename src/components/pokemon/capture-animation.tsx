import { Pressable, StyleSheet, Text } from "react-native";
import Animated, { FadeIn, FadeOut, ZoomIn } from "react-native-reanimated";

import { Pokemon } from "@/models/pokemon-api";
import { PokemonCard } from "@/components/pokemon/pokemon-card";

type CaptureAnimationProps = {
  pokemon: Pokemon;
  onValidate: () => void;
};

export function CaptureAnimation({ pokemon, onValidate }: CaptureAnimationProps) {
  return (
    <Animated.View
      entering={FadeIn.duration(250)}
      exiting={FadeOut.duration(200)}
      style={styles.overlay}
    >
      <Animated.Text
        entering={FadeIn.delay(250).duration(400)}
        style={styles.title}
      >
        {pokemon.name} capturé !
      </Animated.Text>

      <Animated.View
        entering={ZoomIn.springify().damping(12)}
        style={styles.card}
      >
        <PokemonCard pokemons={[pokemon]} col={1} textColor="#fff" />
      </Animated.View>

      <Animated.View entering={FadeIn.delay(450).duration(400)}>
        <Pressable onPress={onValidate} style={styles.button}>
          <Text style={styles.buttonText}>Valider</Text>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    inset: 0,
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    padding: 20,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
  },
  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "800",
    textAlign: "center",
  },
  card: {
    width: 220,
    height: 240,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: "#2EA043",
    backgroundColor: "rgba(46, 160, 67, 0.7)",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
