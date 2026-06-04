import { motion } from 'framer-motion';
import { Calculator, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PremiumCalculatorPreview = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block bg-primary-100 px-4 py-2 rounded-full mb-4">
              <span className="text-primary-700 font-semibold text-sm">📊 Instant Calculation</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
              Calculate Your
              <span className="block text-gradient">Premium in Seconds</span>
            </h2>
            
            <p className="text-xl text-gray-600 mb-8">
              Get instant premium quotes tailored to your age, coverage needs, and policy term. No hidden charges, completely transparent pricing.
            </p>
            
            <ul className="space-y-4 mb-8">
              {[
                'Instant premium calculation',
                'Compare multiple plans',
                'Customize coverage amount',
                'No obligation quotes',
              ].map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center text-gray-700"
                >
                  <div className="w-6 h-6 bg-secondary-500 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  {feature}
                </motion.li>
              ))}
            </ul>
            
            <Link to="/calculator" className="btn-primary inline-flex items-center">
              Try Calculator Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>

          {/* Right Content - Calculator Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-primary p-3 rounded-lg">
                  <Calculator className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold ml-4">Premium Calculator</h3>
              </div>
              
              <div className="space-y-6">
                {/* Age Input */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Age
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      placeholder="30"
                      className="input-field"
                      disabled
                    />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                      years
                    </div>
                  </div>
                </div>

                {/* Coverage Amount */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Coverage Amount
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="1,00,00,000"
                      className="input-field pl-8"
                      disabled
                    />
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                      ₹
                    </div>
                  </div>
                </div>

                {/* Policy Term */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Policy Term
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      placeholder="30"
                      className="input-field"
                      disabled
                    />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                      years
                    </div>
                  </div>
                </div>

                {/* Result */}
                <motion.div
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-xl p-6 text-white"
                >
                  <div className="text-sm font-semibold mb-2">Estimated Monthly Premium</div>
                  <div className="text-4xl font-bold">₹850</div>
                  <div className="text-sm mt-2 opacity-90">Annual: ₹10,200</div>
                </motion.div>

                <button className="w-full bg-gray-100 text-gray-400 font-semibold py-3 px-6 rounded-lg cursor-not-allowed">
                  Calculate Premium
                </button>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-secondary-500 text-white rounded-full px-6 py-3 shadow-xl"
            >
              <div className="text-sm font-bold">100% Free</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PremiumCalculatorPreview;
