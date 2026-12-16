import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Page introuvable" }} />
      <Text style={styles.title}>{"Cette page n'existe pas."}</Text>
      <Link href="/" style={styles.link}>
        {"Retour à l'accueil"}
      </Link>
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
  title: {
    fontSize: 20,
    fontWeight: "700",
  },
  link: {
    color: "#0B7A70",
    fontWeight: "600",
  },
});
