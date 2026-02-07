import { useScroll, useTransform, MotionValue } from 'framer-motion';

export const useScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  
  return {
    scrollYProgress,
    useParallax: (value: MotionValue<number>, distance: number) => {
      return useTransform(value, [0, 1], [-distance, distance]);
    }
  };
};
