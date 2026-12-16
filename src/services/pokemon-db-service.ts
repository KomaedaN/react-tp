import { CapturedPokemon } from "@/models/pokemon-db";
import {
  setDoc,
  doc,
  onSnapshot,
  updateDoc,
  getDoc,
  deleteDoc,
  getDocs,
  collection,
} from "firebase/firestore";
import { db } from "./firebase";

function pokemonsOf(uid: string) {
  return collection(db, "users", uid, "capturedPokemons");
}

export async function addCapturedPokemon(
  uid: string,
  pokemon_id: number,
  description: string,
): Promise<boolean> {
  const ref = doc(pokemonsOf(uid), String(pokemon_id));
  const snapshot = await getDoc(ref);
  if (snapshot.exists()) return false;
  await setDoc(ref, {
    description,
  });
  return true;
}

export function subscribeToCapturedPokemons(
  uid: string,
  onChange: (captured: CapturedPokemon[]) => void,
  onError: (error: Error) => void,
) {
  return onSnapshot(
    pokemonsOf(uid),
    (snapshot) =>
      onChange(
        snapshot.docs.map((d) => ({
          pokemon_id: Number(d.id),
          description: d.data().description ?? "",
        })),
      ),
    onError,
  );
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

export async function deleteAllCapturedPokemons(uid: string) {
  const snapshot = await getDocs(pokemonsOf(uid));
  await Promise.all(snapshot.docs.map((d) => deleteDoc(d.ref)));
}
