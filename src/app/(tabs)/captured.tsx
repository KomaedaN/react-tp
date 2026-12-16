import { Link, router } from "expo-router";
import {
  Pressable,
  SectionList,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { PokemonCell } from "@/components/pokemon/pokemon-card";
import { TYPE_COLORS } from "@/components/type/type-color";
import { StateMessage } from "@/components/ui/state-message";
import { useCapturedPokemons } from "@/hooks/use-captured-pokemons";
import { useColumns } from "@/hooks/use-columns";
import { Pokemon, groupByType, toRows } from "@/models/pokemon-api";

export default function CapturedScreen() {
  const { state, reload } = useCapturedPokemons();
  const columns = useColumns();

  if (state.status === "loading") {
    return <StateMessage loading />;
  }

  if (state.status === "error") {
    return <StateMessage message={state.message} onRetry={reload} />;
  }

  const pokemons = state.data;

  if (pokemons.length === 0) {
    return (
      <View style={styles.center}>
        <Text>{"Tu n'as encore capturé aucun Pokémon."}</Text>

        <Link href="/weather" asChild>
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>Aller capturer des Pokémon</Text>
          </Pressable>
        </Link>
      </View>
    );
  }

  const sections = groupByType(pokemons).map((section) => ({
    title: section.title,
    count: section.data.length,
    data: toRows(section.data, columns),
  }));

  function openPokemon(pokemon: Pokemon) {
    router.push({
      pathname: "/pokemon/[id]",
      params: { id: pokemon.number },
    });
  }

  return (
    <View style={styles.page}>
      <Text style={styles.title}>Mes Pokémon ({pokemons.length})</Text>
      <SectionList
        key={columns}
        sections={sections}
        stickySectionHeadersEnabled
        contentContainerStyle={styles.liste}
        keyExtractor={(row) => row.map((pokemon) => pokemon.number).join("-")}
        renderSectionHeader={({ section }) => (
          <View style={styles.header}>
            <View
              style={[
                styles.dot,
                {
                  backgroundColor:
                    TYPE_COLORS[section.title] ?? TYPE_COLORS.unknown,
                },
              ]}
            />
            <Text style={styles.headerText}>
              {section.title} ({section.count})
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.ligne}>
            {item.map((pokemon) => (
              <PokemonCell
                key={pokemon.number}
                item={pokemon}
                col={columns}
                captured={false}
                dimUncaptured={false}
                onPressPokemon={openPokemon}
              />
            ))}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 16, gap: 12 },
  title: { fontSize: 24, fontWeight: "800" },
  liste: { gap: 8 },
  ligne: { flexDirection: "row", gap: 8 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 8,
    backgroundColor: "#f2f2f2",
  },
  dot: { width: 12, height: 12, borderRadius: 6 },
  headerText: {
    fontSize: 18,
    fontWeight: "700",
    textTransform: "capitalize",
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: "#0B7A70",
  },
  buttonText: { color: "#fff", fontWeight: "700" },
});
