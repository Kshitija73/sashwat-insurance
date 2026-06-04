import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { productService } from '@/services/productService';
import { Product } from '@/types';
import { Shield, Heart, PiggyBank, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await productService.getAllProducts();
      setProducts(data);
    } catch (error) {
      console.error('Failed to load products', error);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'TERM': return Shield;
      case 'WHOLE_LIFE': return Heart;
      case 'ENDOWMENT': return PiggyBank;
      case 'ULIP': return TrendingUp;
      default: return Shield;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'TERM': return { gradient: 'from-blue-500 to-blue-700', bg: 'bg-blue-100', text: 'text-blue-600' };
      case 'WHOLE_LIFE': return { gradient: 'from-red-500 to-red-700', bg: 'bg-red-100', text: 'text-red-600' };
      case 'ENDOWMENT': return { gradient: 'from-green-500 to-green-700', bg: 'bg-green-100', text: 'text-green-600' };
      case 'ULIP': return { gradient: 'from-purple-500 to-purple-700', bg: 'bg-purple-100', text: 'text-purple-600' };
      default: return { gradient: 'from-gray-500 to-gray-700', bg: 'bg-gray-100', text: 'text-gray-600' };
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-primary text-white py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">
              Our Insurance Products
            </h1>
            <p className="text-xl text-gray-100">
              Comprehensive coverage solutions for every need
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container-custom">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product, index) => {
                const Icon = getIcon(product.type);
                const colors = getColor(product.type);
                
                return (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -10, scale: 1.02 }}
                    className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
                  >
                    {/* Header */}
                    <div className={`bg-gradient-to-r ${colors.gradient} p-6 text-white`}>
                      <Icon className="w-12 h-12 mb-4" />
                      <h3 className="text-2xl font-bold">{product.name}</h3>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <p className="text-gray-600 mb-6">{product.description}</p>

                      {/* Features */}
                      <div className="mb-6">
                        <h4 className="font-semibold mb-3">Key Features:</h4>
                        <ul className="space-y-2">
                          {product.features?.slice(0, 4).map((feature, idx) => (
                            <li key={idx} className="flex items-start text-sm text-gray-700">
                              <span className="w-1.5 h-1.5 bg-primary-600 rounded-full mr-2 mt-1.5"></span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Coverage Range */}
                      <div className="bg-gray-50 rounded-lg p-4 mb-6">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <div className="text-gray-600">Min Coverage</div>
                            <div className="font-bold text-primary-600">₹{product.minCoverage?.toLocaleString()}</div>
                          </div>
                          <div>
                            <div className="text-gray-600">Max Coverage</div>
                            <div className="font-bold text-primary-600">₹{product.maxCoverage?.toLocaleString()}</div>
                          </div>
                        </div>
                      </div>

                      <Link
                        to={`/products/${product.id}`}
                        className="w-full btn-primary flex items-center justify-center"
                      >
                        View Details
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
