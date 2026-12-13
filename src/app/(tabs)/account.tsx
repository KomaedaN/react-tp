import { useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useAuth } from "@/hooks/use-auth";
import { updateUserProfile } from "@/services/user-service";

export default function AccountScreen() {
  const { user, signOut, refreshProfile, removeAccount } = useAuth();

  const [pseudo, setPseudo] = useState(user?.pseudo ?? "");
  const [address, setAddress] = useState(user?.address ?? "");
  const [deletePassword, setDeletePassword] = useState("");

  useEffect(() => {
    setPseudo(user?.pseudo ?? "");
    setAddress(user?.address ?? "");
  }, [user?.pseudo, user?.address]);

  if (!user) {
    return null;
  }

  async function handleUpdate() {
    if (!user) {
        return;
    }

    try {
        console.log("Modification du profil...");
        console.log("UID :", user.uid);

        await updateUserProfile(user.uid, {
        pseudo: pseudo.trim(),
        address: address.trim(),
        });

        console.log("Profil modifié avec succès.");

        await refreshProfile();

        if (typeof window !== "undefined") {
        window.alert("Profil mis à jour avec succès.");
        } else {
        Alert.alert(
            "Profil",
            "Le profil a été mis à jour.",
        );
        }
    } catch (error) {
        console.error(
        "Erreur modification profil :",
        error,
        );

        const message =
        error instanceof Error
            ? error.message
            : "Impossible de modifier le profil.";

        if (typeof window !== "undefined") {
        window.alert(message);
        } else {
        Alert.alert("Profil", message);
        }
    }
    }

  async function handleDeleteAccount() {
    try {
      await removeAccount(deletePassword);

      // Le listener Firebase mettra user à null.
      // Le Stack.Protected affichera les écrans d'authentification.
    } catch (error) {
      Alert.alert(
        "Suppression",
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
});