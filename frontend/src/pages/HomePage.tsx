import { motion } from 'framer-motion';
import { ArrowRight, Shield, TrendingUp, Users, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroSection from '@/components/home/HeroSection';
import ProductShowcase from '@/components/home/ProductShowcase';
import PremiumCalculatorPreview from '@/components/home/PremiumCalculatorPreview';
import AchievementsSection from '@/components/home/AchievementsSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CTASection from '@/components/home/CTASection';

const HomePage = () => {
  return (
    <div className="pt-20">
      <HeroSection />
      
      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Why Choose Sashwat Insurance?</h2>
            <p className="section-subtitle">Comprehensive coverage with unmatched benefits</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: 'Comprehensive Coverage',
                description: 'Wide range of insurance products tailored to your needs',
                color: 'text-blue-600',
                bgColor: 'bg-blue-100',
              },
              {
                icon: TrendingUp,
                title: 'Competitive Premiums',
                description: 'Best rates in the market with flexible payment options',
                color: 'text-green-600',
                bgColor: 'bg-green-100',
              },
              {
                icon: Users,
                title: 'Expert Support',
                description: '24/7 customer service and dedicated relationship managers',
                color: 'text-purple-600',
                bgColor: 'bg-purple-100',
              },
              {
                icon: Award,
                title: 'Trusted Brand',
                description: 'Award-winning service with 99% claim settlement ratio',
                color: 'text-orange-600',
                bgColor: 'bg-orange-100',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="card text-center"
              >
                <div className={`${feature.bgColor} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProductShowcase />
      <PremiumCalculatorPreview />
      <AchievementsSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
};

export default HomePage;
