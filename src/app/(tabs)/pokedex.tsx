import { View, StyleSheet } from "react-native";
import { PokemonCard } from "@/components/pokemon/pokemon-card";
import { PokedexFilterMenu } from "@/components/pokemon/pokedex-filter";
import { StateMessage } from "@/components/ui/state-message";
import { useCapturedIds } from "@/hooks/use-captured-ids";
import { useColumns } from "@/hooks/use-columns";
import { usePokedex } from "@/hooks/use-pokedex";

export default function Pokedex() {
  const { state, reload, filter, selectFilter, loadMore, loadingMore } =
    usePokedex();
  const capturedIds = useCapturedIds();
  const columns = useColumns();

  return (
    <View style={styles.page}>
      <PokedexFilterMenu filter={filter} onChange={selectFilter} />
      {state.status === "success" && state.data.length > 0 ? (
        <PokemonCard
          pokemons={state.data}
          col={columns}
          capturedIds={capturedIds}
          dimUncaptured
          onEndReached={loadMore}
          loadingMore={loadingMore}
        />
      ) : (
        <StateMessage
          loading={state.status === "loading"}
          message={
            state.status === "error"
              ? state.message
              : state.status === "success"
                ? "Aucun Pokémon pour ces filtres."
                : "Chargement..."
          }
          onRetry={state.status === "error" ? reload : undefined}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 16 },
});
