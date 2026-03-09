import { useParams, Link } from "react-router-dom";
import { cryptoData } from "../data/cryptoData.jsx";
import { FaArrowLeft, FaChartLine, FaStar, FaShareAlt } from "react-icons/fa";

/**
 * AssetDetail page - Shows detailed information about a specific cryptocurrency
 * Features price chart, stats, and trading options
 */
function AssetDetail() {
  const { id } = useParams();
  const coin = cryptoData.find((c) => c.id === id);

  if (!coin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Asset not found</h2>
          <Link to="/explore" className="text-blue-600 hover:text-blue-700">
            Browse all cryptocurrencies
          </Link>
        </div>
      </div>
    );
  }

  const isPositive = coin.change.startsWith("+");

  return (
    <div className="min-h-screen bg-gray-50 py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link 
          to="/explore" 
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <FaArrowLeft />
          Back to Explore
        </Link>

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="text-4xl md:text-5xl">
                {coin.logo}
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {coin.name}
                </h1>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-gray-500 font-medium">{coin.symbol}</span>
                  <span className={`px-2 py-0.5 rounded text-sm font-medium ${
                    isPositive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}>
                    {coin.change}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                <FaStar className="text-gray-600" />
              </button>
              <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                <FaShareAlt className="text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Chart & About */}
          <div className="lg:col-span-2 space-y-6">
            {/* Price Chart */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Price Chart</h2>
                <div className="flex gap-2">
                  {["1H", "1D", "1W", "1M", "1Y", "ALL"].map((period) => (
                    <button
                      key={period}
                      className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                        period === "1D"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>
              {/* Chart Placeholder */}
              <div className="h-64 md:h-80 bg-gradient-to-t from-blue-50 to-transparent rounded-lg flex items-end justify-between px-4 pb-4">
                {[25, 35, 28, 45, 38, 55, 48, 65, 58, 72, 65, 78, 70, 82, 75, 88, 80, 92, 85, 95, 88, 98, 92, 100, 95].map((height, i) => (
                  <div 
                    key={i} 
                    className="w-3 md:w-4 bg-blue-600 rounded-t opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                    style={{ height: `${height}%` }}
                    title={`Point ${i + 1}`}
                  ></div>
                ))}
              </div>
            </div>

            {/* About Section */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                About {coin.name}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {coin.description}
              </p>
            </div>
          </div>

          {/* Right Column - Stats & Actions */}
          <div className="space-y-6">
            {/* Current Price Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <p className="text-gray-500 text-sm mb-1">Current Price</p>
              <p className="text-3xl font-bold text-gray-900 mb-4">{coin.price}</p>
              
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors shadow-lg hover:shadow-xl mb-3">
                Buy {coin.symbol}
              </button>
              <button className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 rounded-lg transition-colors">
                Sell {coin.symbol}
              </button>
            </div>

            {/* Stats Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FaChartLine className="text-blue-600" />
                Market Stats
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-500">Market Cap</span>
                  <span className="font-semibold text-gray-900">{coin.marketCap}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-500">Volume (24h)</span>
                  <span className="font-semibold text-gray-900">{coin.volume}</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-500">24h Change</span>
                  <span className={`font-semibold ${
                    isPositive ? "text-green-600" : "text-red-600"
                  }`}>
                    {coin.change}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AssetDetail;

