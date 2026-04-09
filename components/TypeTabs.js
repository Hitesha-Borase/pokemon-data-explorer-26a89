'use client';

import { useState, useEffect } from 'react';
import { fetchTypeDetails } from '@/lib/api';
import LoadingSpinner from './LoadingSpinner';

/**
 * Type Tabs component - displays type information in tabs
 */
export default function TypeTabs({ types }) {
  const [activeTab, setActiveTab] = useState(0);
  const [typeData, setTypeData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!types || types.length === 0) return;

    const fetchData = async () => {
      setLoading(true);
      setError('');
      const typeName = types[activeTab].name;

      if (typeData[typeName]) {
        setLoading(false);
        return;
      }

      const result = await fetchTypeDetails(typeName);
      if (result.error) {
        setError(`Error loading ${typeName}: ${result.error}`);
      } else {
        setTypeData((prev) => ({
          ...prev,
          [typeName]: result,
        }));
      }
      setLoading(false);
    };

    fetchData();
  }, [activeTab, types, typeData]);

  if (!types || types.length === 0) {
    return <div className="text-gray-500 p-4">No types available</div>;
  }

  const currentType = types[activeTab].name;
  const currentData = typeData[currentType];

  return (
    <div className="w-full">
      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-gray-300 pb-2">
        {types.map((type, index) => (
          <button
            key={type.name}
            onClick={() => setActiveTab(index)}
            className={`px-4 py-2 font-medium rounded-t-lg transition ${
              activeTab === index
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {type.name.charAt(0).toUpperCase() + type.name.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-4 bg-gray-50 rounded-b-lg min-h-[150px]">
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <div className="text-red-600 p-4">⚠️ {error}</div>
        ) : currentData ? (
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-800">Game Indices:</span>
              <span className="text-blue-600 font-bold text-lg">{currentData.gameIndices}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-800">Moves:</span>
              <span className="text-blue-600 font-bold text-lg">{currentData.moves}</span>
            </div>
          </div>
        ) : (
          <div className="text-gray-500">No data available</div>
        )}
      </div>
    </div>
  );
}
