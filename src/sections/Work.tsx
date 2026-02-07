import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useState, useRef, useCallback } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string;
  color: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Aurora Finance',
    category: 'Web Design / Development',
    year: '2026',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
    color: '#1a1a2e',
  },
  {
    id: 2,
    title: 'Nexus Brand',
    category: 'Brand Identity',
    year: '2026',
    image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&q=80',
    color: '#16213e',
  },
  {
    id: 3,
    title: 'Velocity App',
    category: 'UI/UX Design',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80',
    color: '#0f3460',
  },
  {
    id: 4,
    title: 'Horizon Studio',
    category: 'Web Design / 3D',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=800&q=80',
    color: '#1a1a2e',
  },
  {
    id: 5,
    title: 'Pulse Digital',
    category: 'Development',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    color: '#16213e',
  },
  {
    id: 6,
    title: 'Echo Collective',
    category: 'Brand / Web',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=800&q=80',
    color: '#0f3460',
  },
];

interface Direction {
  x: string;
  y: string;
}

const getDirection = (event: React.MouseEvent<HTMLElement>, element: HTMLElement): Direction => {
  const rect = element.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  
  const deltaX = x - centerX;
  const deltaY = y - centerY;
  
  if (Math.abs(deltaX) > Math.abs(deltaY)) {
    return deltaX > 0 ? { x: '100%', y: '0%' } : { x: '-100%', y: '0%' };
  }
  return deltaY > 0 ? { x: '0%', y: '100%' } : { x: '0%', y: '-100%' };
};

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [direction, setDirection] = useState<Direction>({ x: '0%', y: '100%' });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [imageOffset, setImageOffset] = useState({ x: 0, y: 0 });

  const handleMouseEnter = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const dir = getDirection(e, cardRef.current);
      setDirection(dir);
    }
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMousePosition({ x, y });
      
      // Parallax effect for image
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const offsetX = (x - centerX) / 20;
      const offsetY = (y - centerY) / 20;
      setImageOffset({ x: offsetX, y: offsetY });
    }
  }, []);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative group cursor-pointer overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      {/* Project Image with Parallax */}
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
        <motion.div
          className="absolute inset-0"
          animate={{
            x: isHovered ? imageOffset.x : 0,
            y: isHovered ? imageOffset.y : 0,
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        {/* Direction-aware hover overlay */}
        <motion.div
          className="absolute inset-0 bg-white/10 backdrop-blur-sm"
          initial={{ x: direction.x, y: direction.y, opacity: 0 }}
          animate={{
            x: isHovered ? '0%' : direction.x,
            y: isHovered ? '0%' : direction.y,
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Mouse-follow cursor */}
        <motion.div
          className="absolute pointer-events-none z-20 flex items-center justify-center"
          animate={{
            x: mousePosition.x - 50,
            y: mousePosition.y - 50,
            scale: isHovered ? 1 : 0,
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <div className="w-[100px] h-[100px] rounded-full bg-white flex items-center justify-center">
            <span className="text-black text-xs font-medium uppercase tracking-wider">
              View
            </span>
          </div>
        </motion.div>
      </div>

      {/* Project Info */}
      <div className="mt-6 flex items-start justify-between">
        <div>
          <motion.h3
            className="text-xl md:text-2xl font-medium text-white mb-1"
            animate={{ x: isHovered ? 10 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {project.title}
          </motion.h3>
          <p className="text-sm text-neutral-400 uppercase tracking-wider">
            {project.category}
          </p>
        </div>
        <motion.div
          className="flex items-center gap-1 text-white"
          animate={{ x: isHovered ? 5 : 0, y: isHovered ? -5 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-sm text-neutral-500">{project.year}</span>
          <ArrowUpRight className="w-5 h-5" />
        </motion.div>
      </div>
    </motion.div>
  );
};

export const Work = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true, margin: '-100px' });
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const headerWords = ['Selected', 'Work'];

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative py-32 md:py-48 bg-black overflow-hidden"
    >
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: backgroundY }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black via-neutral-950 to-black" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        </div>
      </motion.div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Section Header */}
        <div ref={headerRef} className="mb-24 md:mb-32">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm uppercase tracking-[0.3em] text-neutral-500 mb-8"
          >
            Portfolio
          </motion.p>

          <h2 className="text-5xl md:text-7xl lg:text-9xl font-bold text-white tracking-tighter">
            {headerWords.map((word, index) => (
              <div key={index} className="overflow-hidden inline-block">
                <motion.span
                  initial={{ y: 100, opacity: 0 }}
                  animate={isInView ? { y: 0, opacity: 1 } : {}}
                  transition={{
                    duration: 1,
                    delay: index * 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block mr-4"
                >
                  {word}
                </motion.span>
              </div>
            ))}
          </h2>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="origin-left h-[1px] bg-gradient-to-r from-white/50 to-transparent mt-12 max-w-2xl"
          />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-24 md:mt-32 flex justify-center"
        >
          <motion.button
            className="group relative px-12 py-5 border border-white/30 text-white text-sm uppercase tracking-wider overflow-hidden"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10 flex items-center gap-3">
              View All Projects
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </span>
            <motion.div
              className="absolute inset-0 bg-white"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
            <span className="absolute inset-0 z-10 flex items-center justify-center gap-3 text-black text-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              View All Projects
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Work;
