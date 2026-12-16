import { useEffect, useState } from "react";

import { useAuth } from "@/hooks/use-auth";
import { Pokemon } from "@/models/pokemon-api";
import { fetchPokemon } from "@/services/pokeapi-service";
import {
  deleteCapturedPokemon,
  getCapturedPokemon,
  updateCapturedPokemon,
} from "@/services/pokemon-db-service";

export function useCapturedPokemon(pokemonId: number) {
  const { user } = useAuth();
  const uid = user?.uid;

  const [pokemon, setPokemon] = useState<Pokemon>();
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!uid) return;

    let cancelled = false;

    Promise.all([fetchPokemon(pokemonId), getCapturedPokemon(uid, pokemonId)])
      .then(([apiPokemon, captured]) => {
        if (!captured) {
          throw new Error("Ce Pokémon n'est pas dans ta collection.");
        }
        if (cancelled) return;
        setPokemon(apiPokemon);
        setDescription(captured.description);
      })
      .catch((e) => {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Erreur de chargement.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [uid, pokemonId]);

  async function save() {
    if (!uid) return false;

    setSaving(true);
    setError("");

    try {
      await updateCapturedPokemon(uid, pokemonId, description.trim());
      return true;
    } catch (e) {
      console.error("Erreur modification :", e);
      setError("Impossible d'enregistrer la description.");
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    if (!uid) return false;

    setDeleting(true);
    setError("");

    try {
      await deleteCapturedPokemon(uid, pokemonId);
      return true;
    } catch (e) {
      console.error("Erreur suppression :", e);
      setError("Impossible de relâcher ce Pokémon.");
      return false;
    } finally {
      setDeleting(false);
    }
  }

  return {
    pokemon,
    description,
    setDescription,
    loading,
    saving,
    deleting,
    error,
    save,
    remove,
  };
}
