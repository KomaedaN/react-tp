import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

import { TypeBadge } from "@/components/type/type-badge";
import { TYPE_COLORS } from "@/components/type/type-color";
import { GENERATIONS, PokedexFilter } from "@/models/pokemon-api";

type PokedexFilterMenuProps = {
  filter: PokedexFilter;
  onChange: (filter: PokedexFilter) => void;
};

const TYPES = Object.keys(TYPE_COLORS).filter((type) => type !== "unknown");

export function PokedexFilterMenu({ filter, onChange }: PokedexFilterMenuProps) {
  const [visible, setVisible] = useState(false);
  const [panelHeight, setPanelHeight] = useState(600);
  const progress = useSharedValue(0);
  const active = filter.generation !== null || filter.type !== null;

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
  }));

  const panelStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - progress.value) * panelHeight }],
  }));

  function open() {
    setVisible(true);
    progress.set(
      withTiming(1, {
        duration: 250,
        easing: Easing.out(Easing.cubic),
      }),
    );
  }

  function close() {
    progress.set(
      withTiming(0, { duration: 200 }, (finished) => {
        if (finished) scheduleOnRN(setVisible, false);
      }),
    );
  }

  function selectGeneration(generation: number) {
    onChange({
      ...filter,
      generation: filter.generation === generation ? null : generation,
    });
  }

  function selectType(type: string) {
    onChange({ ...filter, type: filter.type === type ? null : type });
  }

  return (
    <>
      <View style={styles.bar}>
        <Pressable
          onPress={open}
          style={[styles.button, active && styles.chipActive]}
        >
          <Ionicons
            name="filter"
            size={16}
            color={active ? "#000000" : "#FFFFFF"}
          />
          <Text style={active ? styles.chipTextActive : styles.chipText}>
            Filtres
          </Text>
        </Pressable>
        {filter.generation !== null && (
          <Pressable
            onPress={() => onChange({ ...filter, generation: null })}
            style={styles.activeChip}
          >
            <Text style={styles.chipText}>{`Gen ${filter.generation}`}</Text>
            <Ionicons name="close" size={14} color="#FFFFFF" />
          </Pressable>
        )}
        {filter.type !== null && (
          <Pressable
            onPress={() => onChange({ ...filter, type: null })}
            style={styles.activeChip}
          >
            <TypeBadge type={filter.type} />
            <Ionicons name="close" size={14} color="#FFFFFF" />
          </Pressable>
        )}
      </View>

      <Modal
        visible={visible}
        transparent
        animationType="none"
        onRequestClose={close}
      >
        <Animated.View style={[styles.overlay, overlayStyle]}>
          <Pressable style={styles.fill} onPress={close} />
        </Animated.View>
        <Animated.View
          style={[styles.panel, panelStyle]}
          onLayout={(event) => setPanelHeight(event.nativeEvent.layout.height)}
        >
          <ScrollView contentContainerStyle={styles.content}>
            <Text style={styles.title}>Génération</Text>
            <View style={styles.chips}>
              {GENERATIONS.map((generation) => (
                <Pressable
                  key={generation}
                  onPress={() => selectGeneration(generation)}
                  style={[
                    styles.chip,
                    filter.generation === generation && styles.chipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      filter.generation === generation && styles.chipTextActive,
                    ]}
                  >
                    {`Gen ${generation}`}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.title}>Type</Text>
            <View style={styles.chips}>
              {TYPES.map((type) => (
                <Pressable
                  key={type}
                  onPress={() => selectType(type)}
                  style={{
                    opacity: filter.type === null || filter.type === type ? 1 : 0.4,
                  }}
                >
                  <TypeBadge type={type} />
                </Pressable>
              ))}
            </View>
          </ScrollView>

          <View style={styles.actions}>
            <Pressable
              onPress={() => onChange({ generation: null, type: null })}
              style={styles.action}
            >
              <Text style={styles.chipText}>Réinitialiser</Text>
            </Pressable>
            <Pressable
              onPress={close}
              style={[styles.action, styles.chipActive]}
            >
              <Text style={styles.chipTextActive}>Fermer</Text>
            </Pressable>
          </View>
        </Animated.View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
    padding: 8,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: "rgba(0, 0, 0, 0.65)",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#8C90B4",
  },
  activeChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  fill: {
    flex: 1,
  },
  panel: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    maxHeight: "70%",
    padding: 20,
    gap: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: "rgba(0, 0, 0, 0.9)",
  },
  content: {
    gap: 12,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#8C90B4",
  },
  chipActive: {
    borderColor: "#FFD43B",
    backgroundColor: "#FFD43B",
  },
  chipText: {
    color: "#FFFFFF",
  },
  chipTextActive: {
    color: "#000000",
    fontWeight: "700",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  action: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#8C90B4",
  },
});
