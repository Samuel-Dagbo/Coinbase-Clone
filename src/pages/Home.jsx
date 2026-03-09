import { Link } from "react-router-dom";
import Hero from "../components/layout/Hero";
import HowItWorks from "../components/layout/HowItWorks";
import { cryptoData, trendingCoins } from "../data/cryptoData.jsx";
import CryptoRow from "../components/crypto/cryptoRow.jsx";
import TrendingCoins from "../components/crypto/TrendingCoins.jsx";
import { FaChartLine, FaShieldAlt, FaMobileAlt, FaWallet, FaGlobe, FaAward } from "react-icons/fa";

/**
 * Home page component - Main landing page for the application
 * Features Hero section, features showcase, trending coins, how it works, and crypto listings
 */
function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Crypto Stats Banner */}
      <section className="bg-white py-8 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Stat Card 1 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-lg">📈</span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">24h Volume</p>
                  <p className="font-bold text-gray-900">$60.2B</p>
                </div>
              </div>
            </div>
            {/* Stat Card 2 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-green-200 transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-lg">✓</span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Market Cap</p>
                  <p className="font-bold text-gray-900">$2.75T</p>
                </div>
              </div>
            </div>
            {/* Stat Card 3 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-orange-200 transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-orange-600 text-lg">👥</span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Active Users</p>
                  <p className="font-bold text-gray-900">103M+</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Coins Section - NEW */}
      <TrendingCoins coins={trendingCoins} title="Trending Coins" />

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Why choose Coinbase?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-transparent hover:border-blue-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FaShieldAlt className="text-2xl text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Secure & Trusted</h3>
              <p className="text-gray-600">
                Your crypto is protected by industry-leading security measures and insurance coverage.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-transparent hover:border-green-200">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FaChartLine className="text-2xl text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Real-time Trading</h3>
              <p className="text-gray-600">
                Get access to real-time market data and trade instantly with low fees.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-transparent hover:border-purple-200">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FaMobileAlt className="text-2xl text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Mobile First</h3>
              <p className="text-gray-600">
                Trade anywhere, anytime with our powerful mobile and desktop applications.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-transparent hover:border-orange-200">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FaWallet className="text-2xl text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Multiple Wallets</h3>
              <p className="text-gray-600">
                Store your crypto in our hosted wallet or move to your own private wallet.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-transparent hover:border-teal-200">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FaGlobe className="text-2xl text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Global Reach</h3>
              <p className="text-gray-600">
                Access crypto markets from over 100 countries worldwide.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-transparent hover:border-pink-200">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FaAward className="text-2xl text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Award Winning</h3>
              <p className="text-gray-600">
                Recognized as one of the most trusted cryptocurrency platforms globally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section - NEW */}
      <HowItWorks />

      {/* Crypto Listings Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Top Cryptocurrencies
          </h2>
          <Link 
            to="/explore" 
            className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
          >
            See all
          </Link>
        </div>
        
        {/* Table Header */}
        <div className="hidden md:grid grid-cols-4 lg:grid-cols-5 gap-4 px-6 py-3 bg-gray-50 rounded-t-lg text-sm font-medium text-gray-500">
          <div>Asset</div>
          <div className="text-right">Price</div>
          <div className="text-left">24h Change</div>
          <div className="text-right hidden md:block">Market Cap</div>
          <div className="text-right hidden lg:block">Action</div>
        </div>
        
        {/* Crypto Rows */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          {cryptoData.map((coin) => (
            <CryptoRow key={coin.id} coin={coin} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Start your crypto journey today
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Join millions of users who trust Coinbase to buy, sell, and trade cryptocurrency.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="bg-white text-blue-600 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Create Account
            </Link>
            <Link
              to="/explore"
              className="bg-transparent border-2 border-white text-white font-semibold px-8 py-4 rounded-lg hover:bg-white/10 transition-colors"
            >
              Explore Crypto
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

