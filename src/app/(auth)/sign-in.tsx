import { Link } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useAuth } from "@/hooks/use-auth";

export default function SignInScreen() {
  const { signIn } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Permet d'afficher l'erreur directement dans la page,
  // aussi bien sur Web que sur mobile.
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    console.log("BOUTON CONNEXION CLIQUÉ");

    setError("");

    if (!email.trim() || !password) {
      setError(
        "Veuillez remplir l'e-mail et le mot de passe.",
      );
      return;
    }

    try {
      setLoading(true);

      console.log("Tentative de connexion :", email);

      await signIn(email.trim(), password);

      console.log("CONNEXION RÉUSSIE");

      // Pas de router.replace("/") ici.
      // Stack.Protected détecte automatiquement que
      // user est maintenant connecté.
    } catch (error) {
      console.error("ERREUR CONNEXION :", error);

      setError(
        error instanceof Error
          ? error.message
          : "Une erreur est survenue.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Connexion
      </Text>

      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="E-mail"
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        style={styles.input}
      />

      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Mot de passe"
        secureTextEntry
        style={styles.input}
      />

      {error !== "" && (
        <Text style={styles.error}>
          {error}
        </Text>
      )}

      <Pressable
        onPress={handleSubmit}
        disabled={loading}
        style={[
          styles.button,
          loading && styles.buttonDisabled,
        ]}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>
            Se connecter
          </Text>
        )}
      </Pressable>

      <Link
        href="/(auth)/sign-up"
        style={styles.link}
      >
        Créer un compte
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    gap: 12,
    padding: 24,
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
  },

  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    padding: 12,
  },

  error: {
    color: "#b42318",
    fontWeight: "600",
  },

  button: {
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: "#111827",
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },

  link: {
    textAlign: "center",
    marginTop: 8,
  },
});