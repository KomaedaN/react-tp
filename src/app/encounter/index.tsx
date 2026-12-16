import { View, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { PokemonCard } from "@/components/pokemon/pokemon-card";
import { StateMessage } from "@/components/ui/state-message";
import { useEncounter } from "@/hooks/use-encounter";

export default function Encouter() {
  const { state } = useEncounter("water");
  return (
    <View style={styles.page}>
      {state.status === "success" ? (
        <PokemonCard pokemons={state.data} />
      ) : (
        <StateMessage
          loading={state.status === "loading"}
          message={state.status === "error" ? state.message : "Chargement..."}
        />
      )}
      <Link href="/">Accueil</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 16 },
});
