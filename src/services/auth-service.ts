import {
  createUserWithEmailAndPassword,
  deleteUser,
  EmailAuthProvider,
  onAuthStateChanged,
  reauthenticateWithCredential,
  signInWithEmailAndPassword,
  signOut,
  User as FirebaseUser,
} from "firebase/auth";

import { FirebaseError } from "firebase/app";

import { auth } from "@/services/firebase";
import {
  createUserProfile,
  deleteUserProfile,
} from "@/services/user-service";
import { deleteAllCapturedPokemons } from "@/services/pokemon-db-service";
import { UserProfile } from "@/models/user";

export function translateAuthError(error: unknown): string {
  if (!(error instanceof FirebaseError)) {
    return "Une erreur inattendue est survenue.";
  }

  switch (error.code) {
    case "auth/email-already-in-use":
      return "Cette adresse e-mail est déjà utilisée.";

    case "auth/invalid-email":
      return "L'adresse e-mail est invalide.";

    case "auth/invalid-credential":
      return "E-mail ou mot de passe incorrect.";

    case "auth/weak-password":
      return "Le mot de passe est trop faible.";

    case "auth/user-not-found":
      return "Utilisateur introuvable.";

    case "auth/requires-recent-login":
      return "Reconnecte-toi avant de réaliser cette action sensible.";

    default:
      return "Une erreur d'authentification est survenue.";
  }
}

export async function registerUser(
  email: string,
  password: string,
  pseudo: string,
  address: string,
): Promise<UserProfile> {
  const credential = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  );

  const profile: UserProfile = {
    uid: credential.user.uid,
    email,
    pseudo,
    address,
  };

  await createUserProfile(profile);

  return profile;
}

export async function loginUser(
  email: string,
  password: string,
): Promise<void> {
  await signInWithEmailAndPassword(auth, email, password);
}

export async function logoutUser(): Promise<void> {
  await signOut(auth);
}

export function subscribeToAuthChanges(
  callback: (user: FirebaseUser | null) => void,
) {
  return onAuthStateChanged(auth, callback);
}

export async function deleteAccount(
  firebaseUser: FirebaseUser,
  password: string,
): Promise<void> {
  if (!firebaseUser.email) {
    throw new Error("L'utilisateur ne possède pas d'e-mail.");
  }

  // Les suppressions de compte sont des opérations sensibles.
  // On demande donc une nouvelle authentification avec le mot de passe.
  const credential = EmailAuthProvider.credential(
    firebaseUser.email,
    password,
  );

  await reauthenticateWithCredential(firebaseUser, credential);

  // On supprime d'abord le profil Firestore.
  await deleteAllCapturedPokemons(firebaseUser.uid);
  await deleteUserProfile(firebaseUser.uid);

  // Puis on supprime le compte Firebase Authentication.
  await deleteUser(firebaseUser);
}