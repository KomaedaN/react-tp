import { CapturedPokemon } from "@/models/pokemon-db";
import {
  setDoc,
  doc,
  getDocs,
  updateDoc,
  getDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "./firebase";
import { collection } from "firebase/firestore";

function pokemonsOf(uid: string) {
  return collection(db, "users", uid, "capturedPokemons");
}

export async function addCapturedPokemon(
  uid: string,
  pokemon_id: number,
  description: string,
) {
  await setDoc(doc(pokemonsOf(uid), String(pokemon_id)), {
    description,
  });
}

export async function getCapturedPokemons(
  uid: string,
): Promise<CapturedPokemon[]> {
  const snapshot = await getDocs(pokemonsOf(uid));
  return snapshot.docs.map((d) => ({
    pokemon_id: Number(d.id),
    description: d.data().description ?? "",
  }));
}

export async function getCapturedPokemon(
  uid: string,
  pokemon_id: number,
): Promise<CapturedPokemon | undefined> {
  const snapshot = await getDoc(doc(pokemonsOf(uid), String(pokemon_id)));
  if (!snapshot.exists()) return undefined;
  return { pokemon_id, description: snapshot.data().description ?? "" };
}

export async function updateCapturedPokemon(
  uid: string,
  pokemon_id: number,
  description: string,
) {
  await updateDoc(doc(pokemonsOf(uid), String(pokemon_id)), { description });
}

export async function deleteCapturedPokemon(uid: string, pokemon_id: number) {
  await deleteDoc(doc(pokemonsOf(uid), String(pokemon_id)));
}
