import { PokemonDto } from "@/models/pokemon-api";
import { Pokemon } from "@/models/pokemon-api";
import { PokemonByTypeDto } from "@/models/pokemon-api";

const API_URL = process.env.EXPO_PUBLIC_POKEMON_API;
const POKEMON_BY_TYPE_API_URL = "https://pokeapi.co/api/v2/type";

const SPRITES_URL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon";

export function convertPokemonData(dto: PokemonDto): Pokemon {
  return {
    name: dto.name,
    number: dto.id,
    sprite: `${SPRITES_URL}/${dto.id}.png`,
    animatedSprite:
      dto.id <= 649
        ? `${SPRITES_URL}/versions/generation-v/black-white/animated/${dto.id}.gif`
        : undefined,
    type1: dto.types[0]?.type.name ?? "unknown",
    type2: dto.types[1]?.type.name,
    isFavorite: false,
  };
}
export async function fetchPokemonFromUrl(url: string): Promise<Pokemon> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data: PokemonDto = await response.json();
  return convertPokemonData(data);
}

export async function fetchPokemon(id: number) {
  if (!API_URL) {
    throw new Error("L'API n'est pas valide");
  }

  return fetchPokemonFromUrl(`${API_URL}/${id}`);
}

export async function fetchPokemonByType(type: string, count = 3) {
  const url = POKEMON_BY_TYPE_API_URL;
  if (!url) {
    throw new Error("L'API n'est pas valide");
  }
  const response = await fetch(`${url}/${type}`);

  if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
  const data: PokemonByTypeDto = await response.json();
  if (data.pokemon.length === 0) {
    throw new Error("Aucun pokemon pour ce type");
  }
  const choice = [...data.pokemon]
    .sort(() => Math.random() - 0.5)
    .slice(0, count);
  return Promise.all(choice.map((el) => fetchPokemonFromUrl(el.pokemon.url)));
}

export function getRangePokemonFromAPI(range: number, startId: number) {
  const pokemons: Promise<Pokemon>[] = [];
  for (let i = 0; i < range; i++) {
    const pokemon = fetchPokemon(startId + i);
    pokemons.push(pokemon);
  }
  return Promise.all(pokemons);
}
