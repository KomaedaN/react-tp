import { useEffect, useState } from "react";
import { Pokemon } from "@/models/pokemon-api";
import { getRangePokemonFromAPI } from "@/services/pokeapi-service";

const PAR_PAGE = 20;
const TOTAL_PAGES = 51;
export function usePokedex() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [page, setPage] = useState(1);
  const [inputPage, setInputPage] = useState("1");

  useEffect(() => {
    const startId = (page - 1) * PAR_PAGE + 1;
    getRangePokemonFromAPI(PAR_PAGE, startId)
      .then(setPokemons)
      .catch(console.error);
  }, [page]);

  function selectPageNumber(selectNumber: number) {
    const nextPage = Number.isNaN(selectNumber)
      ? page
      : Math.min(Math.max(selectNumber, 1), TOTAL_PAGES);
    setPage(nextPage);
    setInputPage(String(nextPage));
  }

  return {
    pokemons,
    page,
    inputPage,
    totalPages: TOTAL_PAGES,
    setInputPage,
    selectPageNumber,
  };
}
