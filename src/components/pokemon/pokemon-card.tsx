import Ionicons from "@expo/vector-icons/Ionicons";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Pokemon } from "@/models/pokemon-api";
import { TypeBadge } from "@/components/type/type-badge";
import { TYPE_COLORS } from "@/components/type/type-color";

type PokemonEncounterCardProps = {
  pokemons: Pokemon[];
  col?: number;
  onPressPokemon?: (pokemon: Pokemon) => void;
  onEditPokemon?: (pokemon: Pokemon) => void;
};

export function PokemonCard({
  pokemons,
  col = 3,
  onPressPokemon,
  onEditPokemon,
}: PokemonEncounterCardProps) {
  return (
    <View style={styles.container}>
      <FlatList
        data={pokemons}
        numColumns={col}
        columnWrapperStyle={styles.ligne}
        contentContainerStyle={styles.liste}
        keyExtractor={(pokemon) => String(pokemon.number)}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => onPressPokemon?.(item)}
            disabled={!onPressPokemon}
            style={({ pressed }) => [
              styles.cellule,
              {
                maxWidth: `${100 / col}%`,
                backgroundColor:
                  (TYPE_COLORS[item.type1] ?? TYPE_COLORS.unknown) + "40",
                opacity: pressed ? 0.6 : 1,
              },
            ]}
          >
            <View style={styles.spriteBox}>
              <Image
                style={styles.sprite}
                source={{ uri: item.animatedSprite ?? item.sprite }}
                resizeMode="contain"
              />
            </View>
            <Text>#{item.number}</Text>
            <View style={styles.type}>
              <TypeBadge type={item.type1} />
              {item.type2 && <TypeBadge type={item.type2} />}
            </View>
            <Text numberOfLines={2}>{item.description || item.name}</Text>

            {onEditPokemon && (
              <Pressable
                onPress={() => onEditPokemon(item)}
                hitSlop={8}
                style={styles.editButton}
              >
                <Text>+</Text>
              </Pressable>
            )}
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  ligne: {
    gap: 8,
  },
  liste: {
    gap: 8,
  },
  cellule: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 8,
    borderRadius: 12,
    minHeight: 180,
  },
  spriteBox: {
    width: "100%",
    aspectRatio: 1,
    maxWidth: 96,
    maxHeight: 96,
  },
  sprite: {
    width: "100%",
    height: "100%",
  },
  type: {
    flexDirection: "row",
    gap: 4,
    alignItems: "center",
  },
  editButton: {
    position: "absolute",
    top: 6,
    right: 6,
    padding: 4,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.8)",
  },
});
