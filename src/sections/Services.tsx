import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Palette, Code, Smartphone, Globe, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Palette,
    title: 'Brand Identity',
    description: 'Creating distinctive visual identities that resonate with your audience and stand the test of time.',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Code,
    title: 'Web Development',
    description: 'Building high-performance websites with cutting-edge technology and seamless user experiences.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Designing and developing intuitive mobile applications for iOS and Android platforms.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Globe,
    title: 'Digital Strategy',
    description: 'Developing comprehensive digital strategies that drive growth and maximize ROI.',
    color: 'from-purple-500 to-violet-500',
  },
];

export const Services = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative min-h-screen bg-neutral-900 py-32"
    >
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-4">
            What We Do
          </p>
          <h2 className="text-4xl md:text-6xl font-bold text-white">
            Our Services
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: index * 0.15,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative p-8 bg-neutral-800/50 rounded-2xl overflow-hidden cursor-pointer"
            >
              <motion.div
                initial={false}
                animate={{
                  opacity: hoveredIndex === index ? 1 : 0,
                  scale: hoveredIndex === index ? 1 : 0.8,
                }}
                transition={{ duration: 0.4 }}
                className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-10`}
              />

              <div className="relative z-10">
                <motion.div
                  animate={{
                    y: hoveredIndex === index ? -5 : 0,
                    rotate: hoveredIndex === index ? 5 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}
                >
                  <service.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-400 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <motion.div
                  initial={false}
                  animate={{
                    x: hoveredIndex === index ? 10 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-2 text-white font-medium"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
