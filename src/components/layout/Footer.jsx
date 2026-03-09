import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

/**
 * Footer component with comprehensive links, social media, and app download section
 * Matches Coinbase's footer design
 */
function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {/* Company Column */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Press
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Learn Column */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Learn</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/explore" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Browse crypto prices
                </Link>
              </li>
              <li>
                <Link to="/learn" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Crypto basics
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Tips & tutorials
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Market updates
                </a>
              </li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Support</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Help center
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Contact us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Account status
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Security
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Legal</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Privacy policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Terms of service
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Cookie policy
                </a>
              </li>
            </ul>
          </div>

          {/* Social Column */}
          <div className="col-span-2">
            <h3 className="font-semibold text-gray-900 mb-4">Connect with us</h3>
            <div className="flex gap-4 mb-6">
              <a href="#" className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white transition-all">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-400 hover:text-white transition-all">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-pink-600 hover:text-white transition-all">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-700 hover:text-white transition-all">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-red-600 hover:text-white transition-all">
                <FaYoutube size={20} />
              </a>
            </div>
            
            {/* App Download Links */}
            <h3 className="font-semibold text-gray-900 mb-4">Get the app</h3>
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="flex items-center gap-3 bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg transition-colors">
                <span className="text-2xl">🍎</span>
                <div className="text-left">
                  <p className="text-xs">Download on the</p>
                  <p className="text-sm font-semibold">App Store</p>
                </div>
              </button>
              <button className="flex items-center gap-3 bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg transition-colors">
                <span className="text-2xl">📱</span>
                <div className="text-left">
                  <p className="text-xs">Get it on</p>
                  <p className="text-sm font-semibold">Google Play</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-8 border-gray-200" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-blue-600 text-xl font-bold">₿</span>
            <span className="text-xl font-bold text-gray-900">Coinbase</span>
          </div>
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Coinbase Clone. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

