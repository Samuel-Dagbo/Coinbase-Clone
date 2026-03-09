import { Link } from "react-router-dom";

/**
 * Hero component with gradient background and modern CTA
 * Displays the main value proposition and signup form
 */
function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 via-white to-blue-50 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full opacity-50 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-100 rounded-full opacity-50 blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content - Phone Image */}
          <div className="flex justify-center lg:justify-start animate-slide-up">
            <div className="relative">
              <img 
                src="https://images.ctfassets.net/o10es7wu5gm1/4lbSrfvF333XkPz7WycixQ/afbeefb68eab9405594b2e9bfbb9a152/Hero__4_.png" 
                alt="Coinbase App on Phone" 
                className="w-full sm:max-w-[350px] md:max-w-[400px] lg:max-w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          {/* Right Content - Text */}
          <div className="text-center lg:text-left animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              The future of
              <span className="text-blue-600"> crypto</span> is here.
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-xl mx-auto lg:ml-auto">
              Buy, sell, and trade cryptocurrency on a platform you can trust. 
              Join millions of users worldwide.
            </p>

            {/* Email Signup Form */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto lg:mr-0">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-900 placeholder-gray-400"
              />

              <Link
                to="/signup"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl whitespace-nowrap"
              >
                Get Started
              </Link>
            </div>

            <p className="mt-4 text-sm text-gray-500">
              Already have an account?{" "}
              <Link to="/signin" className="text-blue-600 hover:text-blue-700 font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

