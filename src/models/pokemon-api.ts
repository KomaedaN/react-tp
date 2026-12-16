export type Pokemon = {
  name: string;
  number: number;
  sprite: string;
  animatedSprite?: string;
  type1: string;
  type2?: string;
  description?: string;
};

export type PokemonFilter = {
  search: string;
  type: string | null;
  onlyFavorites: boolean;
  number: number;
};

export function matchesPokemonFilter(
  pokemon: Pokemon,
  filters: PokemonFilter,
): boolean {
  const search = filters.search.trim().toLowerCase();
  const number = Number(filters.number);
  const matchesQuery =
    pokemon.name.toLocaleLowerCase().includes(search) ||
    pokemon.type1.toLocaleLowerCase().includes(search) ||
    pokemon.type2?.toLocaleLowerCase().includes(search) ||
    pokemon.number === number;

  const matchesType =
    filters.type === null ||
    pokemon.type1 === filters.type ||
    pokemon.type2 === filters.type;

  return matchesQuery && matchesType;
}

export type PokedexFilter = {
  generation: number | null;
  type: string | null;
};

export const POKEDEX_SIZE = 1025;
export const GENERATIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export function getIdFromUrl(url: string): number {
  return Number(url.split("/").filter(Boolean).pop());
}

export function intersectIds(first: number[], second: number[]): number[] {
  const secondIds = new Set(second);
  return first.filter((id) => secondIds.has(id));
}

export function pickRandom<T>(items: T[], count: number): T[] {
  const copy = [...items];
  const size = Math.min(count, copy.length);
  for (let i = 0; i < size; i++) {
    const j = i + Math.floor(Math.random() * (copy.length - i));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, size);
}

export function uniqueByNumber(pokemons: Pokemon[]): Pokemon[] {
  return pokemons.filter(
    (pokemon, index) =>
      pokemons.findIndex((other) => other.number === pokemon.number) === index,
  );
}

export type PokemonSection = {
  title: string;
  data: Pokemon[];
};

export function groupByType(pokemons: Pokemon[]): PokemonSection[] {
  const groups = new Map<string, Pokemon[]>();
  for (const pokemon of pokemons) {
    groups.set(pokemon.type1, [...(groups.get(pokemon.type1) ?? []), pokemon]);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([title, data]) => ({
      title,
      data: [...data].sort((a, b) => a.number - b.number),
    }));
}

export function toRows<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

export type NamedApiResourceDto = {
  name: string;
  url: string;
};

export type PokemonTypeDto = {
  type: NamedApiResourceDto;
};

export type PokemonDto = {
  id: number;
  name: string;
  types: PokemonTypeDto[];
};

export type PokemonListDto = {
  results: {
    name: string;
    url: string;
  }[];
};

export type PokemonByTypeDto = {
  name: string;
  pokemon: {
    pokemon: TypePokemon;
  }[];
};

export type GenerationDto = {
  pokemon_species: NamedApiResourceDto[];
};

export type TypePokemon = {
  url: string;
};
