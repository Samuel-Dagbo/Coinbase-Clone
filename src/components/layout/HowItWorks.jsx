import { Link } from "react-router-dom";
import { FaUserPlus, FaShieldAlt, FaBitcoin, FaArrowRight } from "react-icons/fa";

/**
 * HowItWorks component - Step by step guide for new users
 * Shows the process of getting started with Coinbase
 */
function HowItWorks() {
  const steps = [
    {
      icon: <FaUserPlus />,
      title: "Create an account",
      description: "Sign up with your email or phone number. It only takes a minute.",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: <FaShieldAlt />,
      title: "Verify your identity",
      description: "Complete our simple verification process to unlock full features.",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: <FaBitcoin />,
      title: "Start buying crypto",
      description: "Add a payment method and buy cryptocurrency instantly.",
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Get started in minutes
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Buying cryptocurrency on Coinbase is simple and secure. Follow these easy steps to begin your crypto journey.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200"
            >
              {/* Step Number */}
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-lg">
                {index + 1}
              </div>

              {/* Icon */}
              <div className={`w-16 h-16 ${step.color} rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {step.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600">
                {step.description}
              </p>

              {/* Arrow Connector (except for last item) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <div className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-300">
                    <FaArrowRight />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:shadow-blue-200 group"
          >
            Create Free Account
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <p className="mt-4 text-sm text-gray-500">
            No credit card required • Start with as little as GHS 50
          </p>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;

