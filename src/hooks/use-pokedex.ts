import { useEffect, useRef, useState } from "react";
import { Pokemon, PokedexFilter } from "@/models/pokemon-api";
import { AsyncState, toErrorMessage } from "@/models/async-state";
import { getPokedexIds, getPokemonsFromIds } from "@/services/pokeapi-service";

const PAR_PAGE = 20;
export function usePokedex() {
  const [state, setState] = useState<AsyncState<Pokemon[]>>({
    status: "loading",
  });
  const [filter, setFilter] = useState<PokedexFilter>({
    generation: null,
    type: null,
  });
  const [ids, setIds] = useState<number[]>([]);
  const [loadingMore, setLoadingMore] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const request = useRef(0);

  useEffect(() => {
    let cancelled = false;
    request.current++;
    getPokedexIds(filter)
      .then(async (filteredIds) => {
        const pokemons = await getPokemonsFromIds(filteredIds.slice(0, PAR_PAGE));
        if (!cancelled) {
          setIds(filteredIds);
          setState({ status: "success", data: pokemons });
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setState({
            status: "error",
            message: toErrorMessage(error, "Impossible de charger le Pokédex."),
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [filter, attempt]);

  function loadMore() {
    if (state.status !== "success" || loadingMore) return;
    const loaded = state.data;
    if (loaded.length >= ids.length) return;
    const current = request.current;
    setLoadingMore(true);
    getPokemonsFromIds(ids.slice(loaded.length, loaded.length + PAR_PAGE))
      .then((pokemons) => {
        if (current === request.current) {
          setState({ status: "success", data: [...loaded, ...pokemons] });
        }
      })
      .catch((error) => {
        if (current === request.current) {
          setState({
            status: "error",
            message: toErrorMessage(error, "Impossible de charger la suite du Pokédex."),
          });
        }
      })
      .finally(() => {
        if (current === request.current) setLoadingMore(false);
      });
  }

  function selectFilter(nextFilter: PokedexFilter) {
    setState({ status: "loading" });
    setLoadingMore(false);
    setFilter(nextFilter);
  }

  function reload() {
    setState({ status: "loading" });
    setLoadingMore(false);
    setAttempt((current) => current + 1);
  }

  return {
    state,
    reload,
    filter,
    selectFilter,
    loadMore,
    loadingMore,
  };
}
