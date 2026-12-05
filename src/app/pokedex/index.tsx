import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Button,
  TextInput,
} from "react-native";
import { Link } from "expo-router";
import { PokemonCard } from "@/components/pokemon/pokemon-card";
import { usePokedex } from "@/hooks/use-pokedex";

export default function Pokedex() {
  const {
    pokemons,
    page,
    totalPages,
    inputPage,
    setInputPage,
    selectPageNumber,
  } = usePokedex();

  return (
    <View style={styles.page}>
      {pokemons.length > 0 ? (
        <PokemonCard pokemons={pokemons} col={2} />
      ) : (
        <Text>Chargement...</Text>
      )}
      <Link href="/">Accueil</Link>
      <View style={styles.pagination}>
        <Button
          title="Précédent"
          onPress={() => selectPageNumber(page - 1)}
          disabled={page === 1}
        />
        <View style={styles.selecteur}>
          <Text>Page</Text>
          <TextInput
            style={styles.input}
            value={inputPage}
            onChangeText={setInputPage}
            onSubmitEditing={() => selectPageNumber(parseInt(inputPage, 10))}
            keyboardType="number-pad"
            returnKeyType="done"
            selectTextOnFocus
            maxLength={3}
          />
          <Text>{`/ ${totalPages}`}</Text>
          <Button
            title="OK"
            onPress={() => selectPageNumber(parseInt(inputPage, 10))}
          />
        </View>
        <Button
          title="Suivant"
          onPress={() => selectPageNumber(page + 1)}
          disabled={page === totalPages}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 16 },
  ligne: { flexDirection: "row", alignItems: "center", gap: 12 },
  sprite: { width: 64, height: 64, resizeMode: "contain" },
  pagination: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cellule: {
    width: "50%",
    padding: 4,
  },
  card: {
    alignItems: "center",
    padding: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  selecteur: { flexDirection: "row", alignItems: "center", gap: 6 },
  input: {
    minWidth: 48,
    padding: 6,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    textAlign: "center",
  },
  types: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 4,
    marginVertical: 4,
  },
});
