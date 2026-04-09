'use client';

import { useState } from 'react';
import PokemonTable from '@/components/PokemonTable';
import PokemonDetails from '@/components/PokemonDetails';

/**
 * Main Pokémon Explorer Page
 * Combines table and details panel for interactive Pokémon browsing
 */
export default function PokePage() {
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 text-white py-6 px-8">
        <h1 className="text-4xl font-bold">Pokémon Data Explorer</h1>
        <p className="text-blue-100 mt-2">Click on any Pokémon to view details</p>
      </header>

      <div className="flex flex-col md:flex-row min-h-full">
        <PokemonTable onSelect={setSelectedPokemon} />
        <PokemonDetails pokemonName={selectedPokemon} />
      </div>
    </div>
  );
}
