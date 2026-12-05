import { router, Stack, useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useCapturedPokemon } from "@/hooks/use-captured-pokemon";

export default function EditCapturedPokemonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { pokemon, description, setDescription, loading, saving, error, save } =
    useCapturedPokemon(Number(id));

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    );
  }

  if (!pokemon) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
      </View>
    );
  }

  async function handleSave() {
    const ok = await save();
    if (ok) router.back();
  }

  return (
    <View style={styles.page}>
      <Stack.Screen options={{ title: pokemon.name }} />

      <Image
        style={styles.sprite}
        source={{ uri: pokemon.animatedSprite ?? pokemon.sprite }}
        resizeMode="contain"
      />
      <Text style={styles.title}>
        #{pokemon.number} {pokemon.name}
      </Text>

      <Text style={styles.label}>Description</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Écris une note sur ce Pokémon…"
        multiline
        style={styles.input}
      />

      {error !== "" && <Text style={styles.error}>{error}</Text>}

      <Pressable onPress={handleSave} disabled={saving} style={styles.button}>
        {saving ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Enregistrer</Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 20, gap: 12 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  sprite: { width: 120, height: 120, alignSelf: "center" },
  title: {
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
    textTransform: "capitalize",
  },
  label: { fontWeight: "700" },
  input: {
    minHeight: 100,
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    padding: 12,
    textAlignVertical: "top",
  },
  error: { color: "#b42318", fontWeight: "600" },
  button: {
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: "#0B7A70",
  },
  buttonText: { color: "#fff", fontWeight: "700" },
});
