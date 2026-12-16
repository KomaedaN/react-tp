import { useEffect, useState } from "react";

import { useAuth } from "@/hooks/use-auth";
import { subscribeToCapturedPokemons } from "@/services/pokemon-db-service";

export function useCapturedIds() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [ids, setIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (!uid) return;

    return subscribeToCapturedPokemons(
      uid,
      (captured) => setIds(new Set(captured.map((c) => c.pokemon_id))),
      () => setIds(new Set()),
    );
  }, [uid]);

  return ids;
}
