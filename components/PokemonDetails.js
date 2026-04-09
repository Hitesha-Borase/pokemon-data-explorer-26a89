'use client';

import { useState, useEffect } from 'react';
import { fetchPokemonDetails } from '@/lib/api';
import TypeTabs from './TypeTabs';
import LoadingSpinner from './LoadingSpinner';

/**
 * Pokémon Details Panel - displays selected Pokémon details and type tabs
 */
export default function PokemonDetails({ pokemonName }) {
  const [pokemonData, setPokemonData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!pokemonName) {
      setPokemonData(null);
      setError('');
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setError('');
      const result = await fetchPokemonDetails(pokemonName);

      if (result.error) {
        setError(result.error);
        setPokemonData(null);
      } else {
        setPokemonData(result);
      }
      setLoading(false);
    };

    fetchData();
  }, [pokemonName]);

  if (!pokemonName) {
    return (
      <div className="hidden md:flex md:flex-col p-8 bg-gray-50">
        <div className="text-center text-gray-500 py-12">
          <p className="text-lg">Click on a Pokémon to view details</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full md:w-1/3 p-8 bg-gray-50 border-l border-gray-300">
      <h2 className="text-2xl font-bold capitalize mb-6 text-gray-900">
        {pokemonName.charAt(0).toUpperCase() + pokemonName.slice(1)}
      </h2>

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <div className="text-red-600 p-4 bg-red-50 rounded">
          <p className="font-medium">⚠️ Error</p>
          <p>{error}</p>
        </div>
      ) : pokemonData ? (
        <div className="space-y-6">
          {/* Pokémon Image */}
          {pokemonData.sprites?.official_artwork?.front_default && (
            <div className="flex justify-center">
              <img
                src={pokemonData.sprites.official_artwork.front_default}
                alt={pokemonData.name}
                className="w-48 h-48 object-contain"
              />
            </div>
          )}

          {/* Basic Info */}
          <div className="bg-white p-4 rounded-lg">
            <p className="text-gray-600">
              <span className="font-medium">ID:</span> #{pokemonData.id}
            </p>
          </div>

          {/* Type Tabs */}
          {pokemonData.types && pokemonData.types.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-3 text-gray-900">Types</h3>
              <TypeTabs types={pokemonData.types} />
            </div>
          )}
        </div>
      ) : (
        <div className="text-gray-500">No data available</div>
      )}
    </div>
  );
}
