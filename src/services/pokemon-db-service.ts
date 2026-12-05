import { CapturedPokemon } from "@/models/pokemon-db";
import { setDoc, doc, getDocs } from "firebase/firestore";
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

export async function getCapturedPokemonIds(uid: string): Promise<number[]> {
  const snapshot = await getDocs(pokemonsOf(uid));
  return snapshot.docs.map((el) => Number(el.id));
}
