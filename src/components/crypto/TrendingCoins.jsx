import { Link } from "react-router-dom";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import Sparkline from "./Sparkline";

/**
 * TrendingCoins component - Displays top gainers/trending cryptocurrencies
 * Shows trending coins with sparkline charts
 */
function TrendingCoins({ coins, title = "Trending Coins" }) {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              {title}
            </h2>
            <p className="text-gray-500 mt-1">
              Top performing cryptocurrencies this week
            </p>
          </div>
          <Link 
            to="/explore" 
            className="text-blue-600 hover:text-blue-700 font-medium transition-colors hidden md:block"
          >
            See all
          </Link>
        </div>

        {/* Trending Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coins.map((coin, index) => (
            <TrendingCard key={coin.id} coin={coin} index={index} />
          ))}
        </div>

        {/* Mobile View All Link */}
        <div className="mt-6 text-center md:hidden">
          <Link 
            to="/explore" 
            className="inline-block w-full py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors"
          >
            View All Cryptocurrencies
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * Individual Trending Card Component
 */
function TrendingCard({ coin, index }) {
  return (
    <Link 
      to={`/asset/${coin.id}`}
      className="group block bg-white rounded-xl p-5 border border-gray-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/50 transition-all duration-300 transform hover:-translate-y-1"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Card Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 flex items-center justify-center text-2xl bg-gray-50 rounded-full group-hover:scale-110 transition-transform duration-300">
          {coin.logo}
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
            {coin.name}
          </h3>
          <p className="text-sm text-gray-500">{coin.symbol}</p>
        </div>
      </div>

      {/* Sparkline Chart */}
      <div className="flex justify-center my-4">
        <Sparkline data={coin.sparkline} isPositive={coin.isPositive} />
      </div>

      {/* Price Info */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-gray-500">Price</p>
          <p className="text-lg font-bold text-gray-900">{coin.price}</p>
        </div>
        
        {/* Change Badge */}
        <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-sm font-medium ${
          coin.isPositive 
            ? "bg-green-100 text-green-700" 
            : "bg-red-100 text-red-700"
        }`}>
          {coin.isPositive ? (
            <FaArrowUp className="text-xs" />
          ) : (
            <FaArrowDown className="text-xs" />
          )}
          {coin.change}
        </div>
      </div>

      {/* Market Cap */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-500">Market Cap</p>
        <p className="text-sm font-medium text-gray-700">{coin.marketCap}</p>
      </div>
    </Link>
  );
}

export default TrendingCoins;

