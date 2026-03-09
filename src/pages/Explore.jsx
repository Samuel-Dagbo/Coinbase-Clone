import { useState } from "react";
import { cryptoData } from "../data/cryptoData.jsx";
import CryptoRow from "../components/crypto/cryptoRow.jsx";
import { FaSearch } from "react-icons/fa";

/**
 * Explore page component - Browse and search all available cryptocurrencies
 * Features search functionality and filtered crypto listings
 */
function Explore() {
  const [search, setSearch] = useState("");

  // Filter cryptocurrencies based on search input
  const filteredCrypto = cryptoData.filter(
    (coin) =>
      coin.name.toLowerCase().includes(search.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore Cryptocurrencies
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover and track hundreds of cryptocurrencies. Find the right investment for your portfolio.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search for a cryptocurrency..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-400 transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {search && (
            <p className="mt-3 text-sm text-gray-500">
              Found {filteredCrypto.length} result{filteredCrypto.length !== 1 ? 's' : ''} for "{search}"
            </p>
          )}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            All Assets
          </h2>
          <span className="text-sm text-gray-500">
            {filteredCrypto.length} cryptocurrency{filteredCrypto.length !== 1 ? 'ies' : ''}
          </span>
        </div>

        {/* Table Header */}
        <div className="hidden md:grid grid-cols-4 lg:grid-cols-5 gap-4 px-6 py-3 bg-gray-100 rounded-t-lg text-sm font-semibold text-gray-600">
          <div>Asset</div>
          <div className="text-right">Price</div>
          <div className="text-left">24h Change</div>
          <div className="text-right hidden md:block">Market Cap</div>
          <div className="text-right hidden lg:block">Action</div>
        </div>

        {/* Crypto List */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          {filteredCrypto.length > 0 ? (
            filteredCrypto.map((coin) => (
              <CryptoRow key={coin.id} coin={coin} />
            ))
          ) : (
            <div className="p-12 text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No results found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search or browse all cryptocurrencies.
              </p>
              <button
                onClick={() => setSearch("")}
                className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Explore;
