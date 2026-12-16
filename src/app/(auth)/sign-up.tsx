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

export default function SignUpScreen() {
  const { signUp } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [pseudo, setPseudo] = useState("");
  const [address, setAddress] = useState("");

  // Message d'erreur affiché directement dans l'écran.
  const [error, setError] = useState("");

  // Permet d'empêcher plusieurs inscriptions simultanées.
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    console.log("BOUTON INSCRIPTION CLIQUÉ");

    setError("");

    // Vérification des champs obligatoires.
    if (
      !pseudo.trim() ||
      !email.trim() ||
      !password ||
      !confirmation
    ) {
      setError(
        "Veuillez remplir tous les champs obligatoires.",
      );
      return;
    }

    // Vérification des deux mots de passe.
    if (password !== confirmation) {
      setError(
        "Les mots de passe ne correspondent pas.",
      );
      return;
    }

    try {
      setLoading(true);

      console.log(
        "Tentative d'inscription :",
        email,
      );

      await signUp(
        email.trim(),
        password,
        pseudo.trim(),
        address.trim(),
      );

      console.log("INSCRIPTION RÉUSSIE");

      // Pas de router.replace("/") ici.
      // AuthContext va recevoir le nouvel utilisateur
      // via Firebase et Stack.Protected changera
      // automatiquement de groupe.
    } catch (error) {
      console.error(
        "ERREUR INSCRIPTION :",
        error,
      );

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
        Inscription
      </Text>

      <TextInput
        value={pseudo}
        onChangeText={setPseudo}
        placeholder="Pseudo"
        style={styles.input}
      />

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
        value={address}
        onChangeText={setAddress}
        placeholder="Adresse ou ville"
        style={styles.input}
      />

      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Mot de passe"
        secureTextEntry
        style={styles.input}
      />

      <TextInput
        value={confirmation}
        onChangeText={setConfirmation}
        placeholder="Confirmation du mot de passe"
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
            {"S'inscrire"}
          </Text>
        )}
      </Pressable>

      <Link
        href="/(auth)/sign-in"
        style={styles.link}
      >
        {"J'ai déjà un compte"}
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