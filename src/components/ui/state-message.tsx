import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

type StateMessageProps = {
  loading?: boolean;
  message?: string;
  onRetry?: () => void;
};

export function StateMessage({ loading = false, message, onRetry }: StateMessageProps) {
  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator />}
      {message && <Text style={styles.message}>{message}</Text>}
      {onRetry && (
        <Pressable onPress={onRetry} style={styles.button}>
          <Text>Réessayer</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 20,
  },
  message: {
    textAlign: "center",
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderRadius: 8,
  },
});
