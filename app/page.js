import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-bold text-white mb-6">
          🎮 Pokémon Data Explorer
        </h1>
        <p className="text-xl text-white mb-8">
          Explore a comprehensive database of Pokémon with detailed information about their types, 
          moves, and game indices.
        </p>
        <Link
          href="/poke"
          className="inline-block bg-white text-blue-600 font-bold py-4 px-8 rounded-lg hover:bg-blue-50 transition shadow-lg text-lg"
        >
          Start Exploring →
        </Link>
        <div className="mt-12 text-white">
          <h2 className="text-2xl font-semibold mb-4">Features</h2>
          <ul className="text-left inline-block space-y-2">
            <li>✅ Browse Pokémon with pagination</li>
            <li>✅ View detailed Pokémon information</li>
            <li>✅ Explore type-specific data</li>
            <li>✅ Real-time data from PokéAPI</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
