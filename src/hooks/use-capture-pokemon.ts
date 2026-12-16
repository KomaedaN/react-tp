import { useState } from "react";

import { useAuth } from "@/hooks/use-auth";
import { Pokemon } from "@/models/pokemon-api";
import { addCapturedPokemon } from "@/services/pokemon-db-service";

export type CaptureFeedback =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function useCapturePokemon() {
  const { user } = useAuth();
  const [feedback, setFeedback] = useState<CaptureFeedback>({ status: "idle" });
  const [capturedPokemon, setCapturedPokemon] = useState<Pokemon | null>(null);

  async function capture(pokemon: Pokemon) {
    if (!user) return;

    try {
      const captured = await addCapturedPokemon(
        user.uid,
        pokemon.number,
        pokemon.name,
      );
      if (captured) {
        setFeedback({ status: "idle" });
        setCapturedPokemon(pokemon);
        return;
      }
    } catch {
      setFeedback({
        status: "error",
        message: `Impossible de capturer ${pokemon.name}.`,
      });
    }
  }

  function dismiss() {
    setCapturedPokemon(null);
  }

  return { capture, feedback, capturedPokemon, dismiss };
}
