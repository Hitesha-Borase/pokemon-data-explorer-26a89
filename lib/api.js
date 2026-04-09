/**
 * Utility functions for fetching Pokémon data from PokéAPI
 */

const API_BASE = 'https://pokeapi.co/api/v2';

/**
 * Fetch paginated Pokémon list
 */
export async function fetchPokemonList(offset = 0, limit = 10) {
  try {
    const response = await fetch(
      `${API_BASE}/pokemon?offset=${offset}&limit=${limit}`
    );
    if (!response.ok) {
      throw new Error('Failed to fetch Pokémon list');
    }
    const data = await response.json();
    return {
      results: data.results,
      count: data.count,
      error: null,
    };
  } catch (error) {
    return {
      results: [],
      count: 0,
      error: error.message,
    };
  }
}

/**
 * Fetch detailed Pokémon information
 */
export async function fetchPokemonDetails(pokemonName) {
  try {
    const response = await fetch(`${API_BASE}/pokemon/${pokemonName}`);
    if (!response.ok) {
      throw new Error('Failed to fetch Pokémon details');
    }
    const data = await response.json();
    return {
      id: data.id,
      name: data.name,
      types: data.types.map((t) => ({
        name: t.type.name,
        url: t.type.url,
      })),
      sprites: data.sprites,
      error: null,
    };
  } catch (error) {
    return {
      id: null,
      name: null,
      types: [],
      sprites: null,
      error: error.message,
    };
  }
}

/**
 * Fetch type details including game indices and moves
 */
export async function fetchTypeDetails(typeName) {
  try {
    const response = await fetch(`${API_BASE}/type/${typeName}`);
    if (!response.ok) {
      throw new Error('Failed to fetch type details');
    }
    const data = await response.json();
    return {
      gameIndices: data.game_indices.length,
      moves: data.moves.length,
      error: null,
    };
  } catch (error) {
    return {
      gameIndices: 0,
      moves: 0,
      error: error.message,
    };
  }
}
