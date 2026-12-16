import {
  GenerationDto,
  Pokemon,
  PokemonByTypeDto,
  PokemonDto,
  PokedexFilter,
  POKEDEX_SIZE,
  getIdFromUrl,
  intersectIds,
  pickRandom,
} from "@/models/pokemon-api";

const API_URL = process.env.EXPO_PUBLIC_POKEMON_API;
const POKEMON_BY_TYPE_API_URL = "https://pokeapi.co/api/v2/type";
const GENERATION_API_URL = "https://pokeapi.co/api/v2/generation";

const SPRITES_URL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon";

const pokemonCache = new Map<string, Promise<Pokemon>>();
const typeCache = new Map<string, Promise<PokemonByTypeDto>>();
const generationCache = new Map<string, Promise<GenerationDto>>();

function cached<T>(cache: Map<string, Promise<T>>, key: string, load: () => Promise<T>) {
  const existing = cache.get(key);
  if (existing) return existing;
  const promise = load();
  cache.set(key, promise);
  promise.catch(() => cache.delete(key));
  return promise;
}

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
  };
}
export function fetchPokemonFromUrl(url: string): Promise<Pokemon> {
  return cached(pokemonCache, url, async () => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
    const data: PokemonDto = await response.json();
    return convertPokemonData(data);
  });
}

export async function fetchPokemon(id: number) {
  if (!API_URL) {
    throw new Error("L'API n'est pas valide");
  }

  return fetchPokemonFromUrl(`${API_URL}/${id}`);
}

function fetchType(type: string) {
  return cached(typeCache, type, async () => {
    const response = await fetch(`${POKEMON_BY_TYPE_API_URL}/${type}`);

    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
    const json: PokemonByTypeDto = await response.json();
    return json;
  });
}

export async function fetchPokemonByType(type: string, count = 3) {
  const data = await fetchType(type);
  if (data.pokemon.length === 0) {
    throw new Error("Aucun pokemon pour ce type");
  }
  const choice = pickRandom(data.pokemon, count);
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

export function getPokemonsFromIds(ids: number[]) {
  return Promise.all(ids.map((id) => fetchPokemon(id)));
}

export async function getTypeIds(type: string) {
  const data = await fetchType(type);
  return data.pokemon
    .map((el) => getIdFromUrl(el.pokemon.url))
    .filter((id) => id <= POKEDEX_SIZE);
}

export async function getGenerationIds(generation: number) {
  const data = await cached(generationCache, String(generation), async () => {
    const response = await fetch(`${GENERATION_API_URL}/${generation}`);

    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
    const json: GenerationDto = await response.json();
    return json;
  });
  return data.pokemon_species
    .map((species) => getIdFromUrl(species.url))
    .sort((a, b) => a - b);
}

export async function getPokedexIds(filter: PokedexFilter) {
  const allIds = Array.from({ length: POKEDEX_SIZE }, (_, i) => i + 1);
  const [generationIds, typeIds] = await Promise.all([
    filter.generation ? getGenerationIds(filter.generation) : allIds,
    filter.type ? getTypeIds(filter.type) : allIds,
  ]);
  return intersectIds(generationIds, typeIds);
}
