import {
  deleteDoc,
  doc,
  getDoc,
  setDoc,
  updateDoc,
} from "firebase/firestore";

import { db } from "@/services/firebase";
import { UserProfile } from "@/models/user";

const USERS_COLLECTION = "users";

function userRef(uid: string) {
  return doc(db, USERS_COLLECTION, uid);
}

// Création d'un profil utilisateur
export async function createUserProfile(
  profile: UserProfile,
): Promise<void> {
  await setDoc(userRef(profile.uid), profile);
}

// Lecture d'un profil utilisateur
export async function getUserProfile(
  uid: string,
): Promise<UserProfile | undefined> {
  const snapshot = await getDoc(userRef(uid));

  if (!snapshot.exists()) {
    return undefined;
  }

  return snapshot.data() as UserProfile;
}

// Mise à jour d'un profil utilisateur
export async function updateUserProfile(
  uid: string,
  changes: Pick<UserProfile, "pseudo" | "address">,
): Promise<void> {
  await updateDoc(userRef(uid), changes);
}

// Suppression d'un profil utilisateur
export async function deleteUserProfile(
  uid: string,
): Promise<void> {
  await deleteDoc(userRef(uid));
}