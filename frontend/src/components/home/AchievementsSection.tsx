import { motion } from 'framer-motion';
import { Users, Award, TrendingUp, Shield } from 'lucide-react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const AchievementsSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const achievements = [
    {
      icon: Users,
      value: 5000000,
      suffix: '+',
      label: 'Happy Customers',
      description: 'Trusted by millions across India',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Shield,
      value: 99.2,
      suffix: '%',
      label: 'Claim Settlement',
      description: 'Industry-leading settlement ratio',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Award,
      value: 25,
      suffix: '+',
      label: 'Industry Awards',
      description: 'Recognition for excellence',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: TrendingUp,
      value: 50000,
      suffix: ' Cr',
      label: 'Sum Assured',
      description: 'Total coverage provided',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <section ref={ref} className="py-20 bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}></div>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Our Achievements
          </h2>
          <p className="text-xl text-gray-300">
            Numbers that speak for our commitment to excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="relative group"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:border-white/40 transition-all duration-300">
                {/* Icon */}
                <div className={`bg-gradient-to-br ${achievement.color} w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <achievement.icon className="w-8 h-8 text-white" />
                </div>

                {/* Value */}
                <div className="text-5xl font-bold mb-2">
                  {inView && (
                    <CountUp
                      end={achievement.value}
                      duration={2.5}
                      separator=","
                      decimals={achievement.suffix === '%' ? 1 : 0}
                      suffix={achievement.suffix}
                    />
                  )}
                </div>

                {/* Label */}
                <h3 className="text-xl font-semibold mb-2">{achievement.label}</h3>
                
                {/* Description */}
                <p className="text-gray-300 text-sm">{achievement.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
