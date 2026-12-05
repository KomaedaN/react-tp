import {
  StyleSheet,
  Text,
  Image,
  View,
  FlatList,
  Pressable,
} from "react-native";
import { Pokemon } from "@/models/pokemon-api";
import { TypeBadge } from "../type/type-badge";
import { TYPE_COLORS } from "../type/type-color";

type PokemonEncounterCardProps = {
  pokemons: Pokemon[];
  col?: number;
  onPressPokemon?: (pokemon: Pokemon) => void;
};

export function PokemonCard({
  pokemons,
  col = 3,
  onPressPokemon,
}: PokemonEncounterCardProps) {
  return (
    <View style={styles.container}>
      <FlatList
        data={pokemons}
        numColumns={col}
        columnWrapperStyle={styles.ligne}
        keyExtractor={(pokemon) => String(pokemon.number)}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => onPressPokemon?.(item)}
            disabled={!onPressPokemon}
            style={[
              styles.cellule,
              {
                backgroundColor:
                  (TYPE_COLORS[item.type1] ?? TYPE_COLORS.unknown) + "40",
              },
            ]}
          >
            <View style={[styles.card]}>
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
              <Text numberOfLines={1}>{item.name}</Text>
            </View>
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
  spriteBox: {
    width: "100%",
    aspectRatio: 1,
    maxWidth: 96,
    maxHeight: 96,
  },
  ligne: {
    justifyContent: "center",
  },
  cellule: {
    width: "50%",
    alignItems: "center",
    padding: 4,
    margin: 4,
    justifyContent: "center",
    borderRadius: 12,
    minHeight: 180,
  },
  card: {
    width: "100%",
    alignItems: "center",
    padding: 4,
    margin: 4,
    justifyContent: "center",
    borderRadius: 12,
    minHeight: 180,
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
});
