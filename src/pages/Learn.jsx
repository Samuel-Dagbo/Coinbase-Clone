import { Link } from "react-router-dom";
import { learnData } from "../data/learnData";
import { FaBook, FaVideo, FaNewspaper, FaArrowRight } from "react-icons/fa";

/**
 * Learn page - Educational content about cryptocurrency
 * Features categorized articles and learning resources
 */
function Learn() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Learn about cryptocurrency
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about cryptocurrency, blockchain technology, and how to get started.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow cursor-pointer group">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
              <FaBook className="text-2xl text-blue-600 group-hover:text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Crypto Basics</h3>
            <p className="text-gray-600 text-sm">
              Learn the fundamentals of cryptocurrency and blockchain technology.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow cursor-pointer group">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-600 transition-colors">
              <FaVideo className="text-2xl text-green-600 group-hover:text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Video Tutorials</h3>
            <p className="text-gray-600 text-sm">
              Watch step-by-step guides on how to buy, sell, and trade crypto.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow cursor-pointer group">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-600 transition-colors">
              <FaNewspaper className="text-2xl text-purple-600 group-hover:text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Market News</h3>
            <p className="text-gray-600 text-sm">
              Stay up to date with the latest cryptocurrency market news and trends.
            </p>
          </div>
        </div>

        {/* Articles Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {learnData.map((article) => (
              <Link
                to={`/learn/${article.id}`}
                key={article.id}
                className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                {/* Article Image Placeholder */}
                <div className="h-40 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-6xl">📚</span>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
                    Read more
                    <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to start investing?
          </h2>
          <p className="text-blue-100 mb-6 max-w-xl mx-auto">
            Create your account and start trading cryptocurrency in minutes.
          </p>
          <Link
            to="/signup"
            className="inline-block bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Learn;
