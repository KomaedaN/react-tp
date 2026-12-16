import { Image } from "expo-image";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

import { Pokemon } from "@/models/pokemon-api";
import { TypeBadge } from "@/components/type/type-badge";
import { TYPE_COLORS } from "@/components/type/type-color";

type PokemonEncounterCardProps = {
  pokemons: Pokemon[];
  col?: number;
  onPressPokemon?: (pokemon: Pokemon) => void;
  textColor?: string;
  capturedIds?: Set<number>;
  dimUncaptured?: boolean;
  onEndReached?: () => void;
  loadingMore?: boolean;
};

const POKEBALL = require("../../../assets/images/pokeball.png");

export function PokemonCard({
  pokemons,
  col = 3,
  onPressPokemon,
  textColor,
  capturedIds,
  dimUncaptured = false,
  onEndReached,
  loadingMore = false,
}: PokemonEncounterCardProps) {
  return (
    <View style={styles.container}>
      <FlatList
        key={col}
        data={pokemons}
        numColumns={col}
        columnWrapperStyle={col > 1 ? styles.ligne : undefined}
        contentContainerStyle={styles.liste}
        keyExtractor={(pokemon) => String(pokemon.number)}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loadingMore ? <ActivityIndicator style={styles.footer} /> : undefined
        }
        renderItem={({ item }) => (
          <PokemonCell
            item={item}
            col={col}
            textColor={textColor}
            captured={capturedIds?.has(item.number) ?? false}
            dimUncaptured={dimUncaptured}
            onPressPokemon={onPressPokemon}
          />
        )}
      />
    </View>
  );
}

type PokemonCellProps = {
  item: Pokemon;
  col: number;
  textColor?: string;
  captured: boolean;
  dimUncaptured: boolean;
  onPressPokemon?: (pokemon: Pokemon) => void;
};

export function PokemonCell({
  item,
  col,
  textColor,
  captured,
  dimUncaptured,
  onPressPokemon,
}: PokemonCellProps) {
  const dimmed = dimUncaptured ? !captured : captured;
  const offset = useSharedValue(0);
  const shakeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.value }],
  }));

  function handlePress() {
    if (captured) {
      offset.set(
        withSequence(
          withTiming(-8, { duration: 50 }),
          withRepeat(withTiming(8, { duration: 100 }), 3, true),
          withTiming(0, { duration: 50 }),
        ),
      );
      return;
    }
    onPressPokemon?.(item);
  }

  return (
    <Animated.View
      style={[styles.cellBox, { maxWidth: `${100 / col}%` }, shakeStyle]}
    >
      <Pressable
        onPress={handlePress}
        disabled={!onPressPokemon}
        style={({ pressed }) => [
          styles.cellule,
          {
            backgroundColor:
              (TYPE_COLORS[item.type1] ?? TYPE_COLORS.unknown) + "90",
            opacity: dimmed ? 0.5 : pressed ? 0.6 : 1,
          },
        ]}
      >
        {captured && (
          <Image style={styles.captured} source={POKEBALL} contentFit="contain" />
        )}
        <View style={styles.spriteBox}>
          <Image
            style={styles.sprite}
            source={item.animatedSprite ?? item.sprite}
            contentFit="contain"
            cachePolicy="memory-disk"
          />
        </View>
        <Text style={[styles.info, { color: textColor }]}>#{item.number}</Text>
        <View style={[styles.type, styles.info]}>
          <TypeBadge type={item.type1} />
          {item.type2 && <TypeBadge type={item.type2} />}
        </View>
        <Text numberOfLines={2} style={[styles.info, { color: textColor }]}>
          {item.description || item.name}
        </Text>
        {captured && !dimUncaptured && (
          <Text style={[styles.info, { color: textColor }]}>Déjà capturé</Text>
        )}
      </Pressable>
    </Animated.View>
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
  footer: {
    paddingVertical: 16,
  },
  cellBox: {
    flex: 1,
  },
  cellule: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 8,
    borderRadius: 12,
    minHeight: 230,
  },
  captured: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 18,
    height: 18,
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
  info: {
    paddingVertical: 4,
  },
  type: {
    flexDirection: "row",
    gap: 4,
    alignItems: "center",
  },
});
