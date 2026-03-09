import { Link, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { FaBars, FaTimes, FaSearch, FaChevronDown, FaUser, FaCoins, FaBook, FaChartLine } from "react-icons/fa";
import { SiBitcoincash } from "react-icons/si";
import { cryptoData } from "../../data/cryptoData.jsx";

/**
 * Navbar component with glassmorphism effect, functional search, and mega menu
 * Provides navigation links, search functionality, and mobile menu
 */
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  // Handle search functionality
  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const filtered = cryptoData.filter(
        (coin) =>
          coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
      setShowSearchDropdown(true);
    } else {
      setSearchResults([]);
      setShowSearchDropdown(false);
    }
  }, [searchQuery]);

  // Close search dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSelect = (coinId) => {
    setSearchQuery("");
    setShowSearchDropdown(false);
    navigate(`/asset/${coinId}`);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-blue-600 p-1.5 rounded-lg group-hover:bg-blue-700 transition-colors">
              <SiBitcoincash className="text-2xl text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Coinbase</span>
          </Link>

          {/* Desktop Navigation with Mega Menu */}
          <div className="hidden md:flex items-center gap-1">
            {/* Products Dropdown (Mega Menu) */}
            <div 
              className="relative"
              onMouseEnter={() => setShowMegaMenu(true)}
              onMouseLeave={() => setShowMegaMenu(false)}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-gray-600 hover:text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition-all">
                Products
                <FaChevronDown className={`text-xs transition-transform ${showMegaMenu ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Mega Menu Dropdown */}
              {showMegaMenu && (
                <div className="absolute top-full left-0 w-80 bg-white rounded-xl shadow-xl border border-gray-100 mt-2 py-4 animate-fade-in">
                  <div className="px-4">
                    <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Trade</h3>
                    <Link to="/explore" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FaCoins className="text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Buy & Sell</p>
                        <p className="text-sm text-gray-500">Trade cryptocurrencies instantly</p>
                      </div>
                    </Link>
                    <Link to="/explore" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FaChartLine className="text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Exchange</p>
                        <p className="text-sm text-gray-500">Advanced trading platform</p>
                      </div>
                    </Link>
                  </div>
                  <hr className="my-3 border-gray-100" />
                  <div className="px-4">
                    <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Learn</h3>
                    <Link to="/learn" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FaBook className="text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Learn</p>
                        <p className="text-sm text-gray-500">Crypto guides & tutorials</p>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>
            
            {/* Learn Link */}
            <Link 
              to="/learn" 
              className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition-all"
            >
              Learn
            </Link>
            
            {/* Search Bar with Dropdown */}
            <div className="relative mx-4" ref={searchRef}>
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-64 pl-10 pr-4 py-2 bg-gray-100 hover:bg-gray-200 border-0 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => searchQuery && setShowSearchDropdown(true)}
                />
              </div>
              
              {/* Search Results Dropdown */}
              {showSearchDropdown && (
                <div className="absolute top-full left-0 w-80 bg-white rounded-xl shadow-xl border border-gray-100 mt-2 py-2 animate-fade-in max-h-80 overflow-y-auto">
                  {searchResults.length > 0 ? (
                    searchResults.map((coin) => (
                      <button
                        key={coin.id}
                        onClick={() => handleSearchSelect(coin.id)}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                      >
                        <div className="text-xl w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full">
                          {coin.logo}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{coin.name}</p>
                          <p className="text-sm text-gray-500">{coin.symbol}</p>
                        </div>
                        <span className={`text-sm font-medium ${
                          coin.isPositive ? "text-green-600" : "text-red-600"
                        }`}>
                          {coin.change}
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-6 text-center text-gray-500">
                      No results found for "{searchQuery}"
                    </div>
                  )}
                </div>
              )}
            </div>
            
            {/* Sign in Link */}
            <Link 
              to="/signin" 
              className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition-all"
            >
              Sign in
            </Link>
            
            {/* Get Started Button */}
            <Link
              to="/signup"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 animate-slide-up">
          <div className="px-4 py-4 space-y-3">
            {/* Search in Mobile */}
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Search cryptocurrencies..."
                className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <FaSearch className="absolute left-3 top-4 text-gray-400" />
              
              {/* Mobile Search Results */}
              {showSearchDropdown && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white rounded-lg shadow-lg border border-gray-100 mt-1 z-50 max-h-60 overflow-y-auto">
                  {searchResults.map((coin) => (
                    <button
                      key={coin.id}
                      onClick={() => {
                        handleSearchSelect(coin.id);
                        setIsOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left border-b border-gray-100"
                    >
                      <div className="text-xl">{coin.logo}</div>
                      <div>
                        <p className="font-medium text-gray-900">{coin.name}</p>
                        <p className="text-sm text-gray-500">{coin.symbol}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <Link
              to="/explore"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg font-medium transition-colors"
            >
              Explore
            </Link>
            <Link
              to="/learn"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg font-medium transition-colors"
            >
              Learn
            </Link>
            <hr className="border-gray-200" />
            <Link
              to="/signin"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg font-medium transition-colors"
            >
              Sign in
            </Link>
            <Link
              to="/signup"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white text-center font-semibold rounded-lg transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

