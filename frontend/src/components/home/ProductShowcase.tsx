import { motion } from 'framer-motion';
import { Shield, Heart, TrendingUp, PiggyBank, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductShowcase = () => {
  const products = [
    {
      id: 'term-life',
      icon: Shield,
      title: 'Term Life Insurance',
      description: 'Pure protection at affordable premiums. Secure your family\'s financial future.',
      features: ['High coverage', 'Low premiums', 'Tax benefits', 'Flexible terms'],
      color: 'from-blue-500 to-blue-700',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      id: 'whole-life',
      icon: Heart,
      title: 'Whole Life Insurance',
      description: 'Lifetime protection with guaranteed returns and maturity benefits.',
      features: ['Lifetime coverage', 'Guaranteed returns', 'Loan facility', 'Wealth creation'],
      color: 'from-red-500 to-red-700',
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600',
    },
    {
      id: 'endowment',
      icon: PiggyBank,
      title: 'Endowment Plans',
      description: 'Dual benefit of insurance protection and guaranteed savings.',
      features: ['Savings + Protection', 'Maturity benefits', 'Bonus additions', 'Tax savings'],
      color: 'from-green-500 to-green-700',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      id: 'ulip',
      icon: TrendingUp,
      title: 'ULIPs',
      description: 'Market-linked returns with life insurance coverage for wealth growth.',
      features: ['Market returns', 'Flexible investment', 'Switching options', 'Tax benefits'],
      color: 'from-purple-500 to-purple-700',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Our Insurance Products</h2>
          <p className="section-subtitle">
            Choose from our comprehensive range of life insurance solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              
              {/* Content */}
              <div className="relative bg-white group-hover:bg-transparent p-6 h-full transition-colors duration-300">
                <div className={`${product.iconBg} group-hover:bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors duration-300`}>
                  <product.icon className={`w-8 h-8 ${product.iconColor} group-hover:text-white transition-colors duration-300`} />
                </div>
                
                <h3 className="text-xl font-bold mb-3 group-hover:text-white transition-colors duration-300">
                  {product.title}
                </h3>
                
                <p className="text-gray-600 group-hover:text-white/90 mb-4 transition-colors duration-300">
                  {product.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700 group-hover:text-white transition-colors duration-300">
                      <span className="w-1.5 h-1.5 bg-primary-600 group-hover:bg-white rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Link
                  to={`/products/${product.id}`}
                  className="inline-flex items-center text-primary-600 group-hover:text-white font-semibold transition-colors duration-300"
                >
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link to="/products" className="btn-primary inline-flex items-center">
            View All Products
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductShowcase;
