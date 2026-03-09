import { Link } from "react-router-dom";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import Sparkline from "./Sparkline";

/**
 * CryptoRow component for displaying cryptocurrency data in a table row
 * Features hover effects, color-coded price changes, and sparkline charts
 */
function CryptoRow({ coin }) {
  const isPositive = coin.change.startsWith("+");

  return (
    <Link 
      to={`/asset/${coin.id}`}
      className="block group"
    >
      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-4 p-4 md:px-6 md:py-4 border-b border-gray-100 hover:bg-blue-50/50 hover:border-l-4 hover:border-l-blue-600 transition-all duration-200 items-center bg-white">
        
        {/* Crypto Info */}
        <div className="flex items-center gap-2 md:gap-3 col-span-1">
          <div className="text-xl md:text-2xl w-8 h-8 md:w-10 md:h-10 flex items-center justify-center bg-gray-50 rounded-full group-hover:scale-110 transition-transform">
            {coin.logo}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm md:text-base">
              {coin.name}
            </h3>
            <p className="text-xs md:text-sm text-gray-500">{coin.symbol}</p>
          </div>
        </div>
        
        {/* Price - Now visible on mobile */}
        <div className="block md:hidden text-right">
          <span className="font-medium text-gray-900 text-sm">{coin.price}</span>
        </div>
        
        {/* Price - Desktop */}
        <div className="hidden md:block lg:block text-right">
          <span className="font-medium text-gray-900">{coin.price}</span>
        </div>
        
        {/* 24h Change with Sparkline */}
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs md:text-sm font-medium ${
            isPositive 
              ? "bg-green-100 text-green-700" 
              : "bg-red-100 text-red-700"
          }`}>
            {isPositive ? (
              <FaArrowUp className="text-xs" />
            ) : (
              <FaArrowDown className="text-xs" />
            )}
            {coin.change}
          </span>
          {/* Mini Sparkline - Desktop only */}
          <div className="hidden lg:block">
            <Sparkline data={coin.sparkline} isPositive={coin.isPositive} />
          </div>
        </div>
        
        {/* Market Cap - Hidden on small screens */}
        <div className="hidden md:block text-right text-gray-600">
          <span className="text-sm">{coin.marketCap}</span>
        </div>
        
        {/* Actions - Buy Button */}
        <div className="hidden md:flex items-center justify-end">
          {/* Buy Button */}
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0">
            Buy
          </button>
        </div>
      </div>
    </Link>
  );
}

export default CryptoRow;

