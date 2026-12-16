import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useAuth } from "@/hooks/use-auth";
import { useProfile } from "@/hooks/use-profile";

export default function AccountScreen() {
  const { user, signOut, removeAccount } = useAuth();
  const { updateProfile } = useProfile();

  const [pseudo, setPseudo] = useState(user?.pseudo ?? "");
  const [address, setAddress] = useState(user?.address ?? "");
  const [deletePassword, setDeletePassword] = useState("");
  const [message, setMessage] = useState("");

  if (!user) {
    return null;
  }

  async function handleUpdate() {
    setMessage("");

    try {
      await updateProfile({
        pseudo: pseudo.trim(),
        address: address.trim(),
      });
      setMessage("Profil mis à jour avec succès.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Impossible de modifier le profil.",
      );
    }
  }

  async function handleDeleteAccount() {
    setMessage("");

    try {
      await removeAccount(deletePassword);

      // Le listener Firebase mettra user à null.
      // Le Stack.Protected affichera les écrans d'authentification.
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Impossible de supprimer le compte.",
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mon compte</Text>

      <Text>UID : {user.uid}</Text>
      <Text>E-mail : {user.email}</Text>

      <TextInput
        value={pseudo}
        onChangeText={setPseudo}
        placeholder="Pseudo"
        style={styles.input}
      />

      <TextInput
        value={address}
        onChangeText={setAddress}
        placeholder="Adresse"
        style={styles.input}
      />

      {message !== "" && <Text style={styles.message}>{message}</Text>}

      <Pressable onPress={handleUpdate} style={styles.button}>
        <Text style={styles.buttonText}>Enregistrer</Text>
      </Pressable>

      <Pressable onPress={signOut} style={styles.secondaryButton}>
        <Text>Se déconnecter</Text>
      </Pressable>

      <Text style={styles.subtitle}>
        Suppression du compte
      </Text>

      <TextInput
        value={deletePassword}
        onChangeText={setDeletePassword}
        placeholder="Mot de passe actuel"
        secureTextEntry
        style={styles.input}
      />

      <Pressable onPress={handleDeleteAccount} style={styles.dangerButton}>
        <Text style={styles.buttonText}>
          Supprimer mon compte
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
  },
  subtitle: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: "700",
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
  },
  button: {
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: "#111827",
  },
  secondaryButton: {
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
  },
  dangerButton: {
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: "#b42318",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },
  message: {
    fontWeight: "600",
  },
});