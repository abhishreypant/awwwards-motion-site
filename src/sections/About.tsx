import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef } from 'react';

export const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative min-h-screen bg-black py-32 overflow-hidden"
    >
      <motion.div style={{ opacity }} className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <motion.div
              style={{ y: y1 }}
              className="relative z-10"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-lg"
              >
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                  alt="Our workspace"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </motion.div>
            </motion.div>

            <motion.div
              style={{ y: y2 }}
              className="absolute -bottom-20 -right-20 w-64 h-64 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full blur-3xl opacity-30"
            />
          </div>

          <div className="space-y-8">
            <motion.p
              custom={0}
              variants={textVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="text-sm uppercase tracking-[0.3em] text-gray-400"
            >
              About Us
            </motion.p>

            <motion.h2
              custom={1}
              variants={textVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="text-4xl md:text-6xl font-bold text-white leading-tight"
            >
              Crafting Digital
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                Masterpieces
              </span>
            </motion.h2>

            <motion.p
              custom={2}
              variants={textVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="text-lg text-gray-400 leading-relaxed"
            >
              We are an award-winning creative studio specializing in immersive digital experiences. 
              Our team combines cutting-edge technology with artistic vision to create websites 
              that captivate, engage, and convert.
            </motion.p>

            <div className="grid grid-cols-3 gap-8 pt-8">
              {[
                { number: '150+', label: 'Projects' },
                { number: '50+', label: 'Awards' },
                { number: '12', label: 'Years' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  custom={3 + index}
                  variants={textVariants}
                  initial="hidden"
                  animate={isInView ? 'visible' : 'hidden'}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-500 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
