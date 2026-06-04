import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useState } from 'react';

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Business Owner',
      content: 'Sashwat Insurance provided me with the perfect term plan for my family. The claim settlement was smooth and hassle-free when I needed it most. Highly recommended!',
      rating: 5,
      image: '👨‍💼',
    },
    {
      name: 'Priya Sharma',
      role: 'Software Engineer',
      content: 'The premium calculator helped me choose the right coverage amount. The customer service team was very helpful in explaining all the policy details.',
      rating: 5,
      image: '👩‍💻',
    },
    {
      name: 'Amit Patel',
      role: 'Doctor',
      content: 'I have been with Sashwat for 10 years now. Their ULIP plans have given me excellent returns while providing life coverage. Very satisfied with their service.',
      rating: 5,
      image: '👨‍⚕️',
    },
    {
      name: 'Sneha Reddy',
      role: 'Teacher',
      content: 'The endowment plan I purchased has been a great savings tool. The maturity benefit helped me fund my daughter\'s education. Thank you Sashwat!',
      rating: 5,
      image: '👩‍🏫',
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
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">
            Real stories from real people who trust us with their future
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Main Testimonial */}
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-3xl p-8 md:p-12 mb-8 relative"
          >
            <Quote className="absolute top-8 right-8 w-16 h-16 text-primary-200" />
            
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center text-4xl shadow-xl">
                  {testimonials[activeIndex].image}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                {/* Stars */}
                <div className="flex justify-center md:justify-start mb-4">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-xl md:text-2xl text-gray-700 mb-6 leading-relaxed">
                  "{testimonials[activeIndex].content}"
                </p>

                {/* Author */}
                <div>
                  <h4 className="text-xl font-bold text-gray-900">
                    {testimonials[activeIndex].name}
                  </h4>
                  <p className="text-gray-600">{testimonials[activeIndex].role}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Testimonial Thumbnails */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {testimonials.map((testimonial, index) => (
              <motion.button
                key={index}
                onClick={() => setActiveIndex(index)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`p-4 rounded-xl transition-all duration-300 ${
                  activeIndex === index
                    ? 'bg-gradient-primary text-white shadow-lg'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                <div className="text-3xl mb-2">{testimonial.image}</div>
                <div className={`text-sm font-semibold ${
                  activeIndex === index ? 'text-white' : 'text-gray-900'
                }`}>
                  {testimonial.name}
                </div>
                <div className={`text-xs ${
                  activeIndex === index ? 'text-white/80' : 'text-gray-600'
                }`}>
                  {testimonial.role}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
