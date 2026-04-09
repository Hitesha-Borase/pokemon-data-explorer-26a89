'use client';

import { useState, useEffect } from 'react';
import { fetchPokemonList } from '@/lib/api';
import LoadingSpinner from './LoadingSpinner';

/**
 * Pokémon Table Component - displays paginated list of Pokémon
 */
export default function PokemonTable({ onSelect, initialPage = 1 }) {
  const [pokemonList, setPokemonList] = useState([]);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const itemsPerPage = 10;
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError('');

      const offset = (currentPage - 1) * itemsPerPage;
      const result = await fetchPokemonList(offset, itemsPerPage);

      if (result.error) {
        setError(result.error);
        setPokemonList([]);
      } else {
        setPokemonList(result.results);
        setTotalCount(result.count);
      }
      setLoading(false);
    };

    fetchData();
  }, [currentPage]);

  const handlePrevious = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  const handleRowClick = (pokemonName) => {
    onSelect(pokemonName);
  };

  return (
    <div className="flex-1 p-8 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead className="bg-gray-300 text-gray-900">
            <tr>
              <th className="border border-gray-300 px-6 py-3 text-left font-semibold">
                Sr. No.
              </th>
              <th className="border border-gray-300 px-6 py-3 text-left font-semibold">
                Poke Name
              </th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="2" className="py-8">
                  <LoadingSpinner />
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="2" className="border border-gray-300 px-6 py-4 text-red-600">
                  <div className="bg-red-50 p-4 rounded">
                    <p className="font-medium">⚠️ Error Loading Data</p>
                    <p className="text-sm">{error}</p>
                  </div>
                </td>
              </tr>
            ) : pokemonList.length === 0 ? (
              <tr>
                <td colSpan="2" className="border border-gray-300 px-6 py-4 text-gray-500 text-center">
                  No Pokémon found
                </td>
              </tr>
            ) : (
              pokemonList.map((pokemon, index) => (
                <tr
                  key={pokemon.name}
                  onClick={() => handleRowClick(pokemon.name)}
                  className="hover:bg-blue-50 cursor-pointer transition"
                >
                  <td className="border border-gray-300 px-6 py-4 font-bold text-orange-600">
                    {(currentPage - 1) * itemsPerPage + index + 1}
                  </td>
                  <td className="border border-gray-300 px-6 py-4 text-blue-600 hover:text-blue-800 hover:underline">
                    {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center justify-between mt-6 p-4 bg-gray-50 rounded-lg">
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1 || loading}
          className={`px-4 py-2 font-medium rounded transition ${
            currentPage === 1 || loading
              ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          ← Prev
        </button>

        <div className="flex items-center gap-3">
          <span className="text-gray-600">
            Page <span className="font-bold text-blue-600">{currentPage}</span>
          </span>
          <span className="text-gray-400">|</span>
          <span className="text-gray-600">
            Total: <span className="font-bold text-blue-600">{totalCount}</span>
          </span>
        </div>

        <button
          onClick={handleNext}
          disabled={currentPage >= totalPages || loading}
          className={`px-4 py-2 font-medium rounded transition ${
            currentPage >= totalPages || loading
              ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
