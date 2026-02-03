import React from 'react';
import { motion, useInView } from 'framer-motion';
import { SectionProps } from '../types';
import { THEMES } from '../constants';

const StorySection: React.FC<SectionProps> = ({ title, text, theme, alignment, Icon }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { margin: "-20% 0px -20% 0px", once: true });
  const themeConfig = THEMES[theme];
  const ThemeIcon = Icon || themeConfig.icon;

  return (
    <section ref={ref} className="min-h-[80vh] flex items-center justify-center relative py-20">
      {/* Background Gradient Spot */}
      <div className={`absolute inset-0 bg-gradient-to-b ${themeConfig.bg} opacity-40 transition-opacity duration-1000`} />
      
      <div className={`container mx-auto px-6 relative z-10 flex ${alignment === 'left' ? 'flex-row' : 'flex-row-reverse'} items-center gap-12 md:gap-24 flex-wrap md:flex-nowrap justify-center`}>
        
        {/* Visual Element */}
        <motion.div
            initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
            animate={isInView ? { scale: 1, opacity: 1, rotate: 0 } : {}}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className={`w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center ${themeConfig.glow}`}
        >
            <ThemeIcon className={`w-32 h-32 md:w-40 md:h-40 ${themeConfig.accent} opacity-80`} strokeWidth={0.5} />
        </motion.div>

        {/* Text Content */}
        <div className={`max-w-xl ${alignment === 'left' ? 'text-left' : 'text-right'} flex flex-col ${alignment === 'left' ? 'items-start' : 'items-end'}`}>
          <motion.h2 
            initial={{ y: 30, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className={`font-script text-5xl md:text-7xl mb-6 ${themeConfig.accent}`}
          >
            {title}
          </motion.h2>
          
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-sans text-lg md:text-xl text-gray-300 leading-relaxed font-light"
          >
            {text}
          </motion.p>

           <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: '100px' } : {}}
            transition={{ duration: 1.5, delay: 0.8 }}
            className={`h-0.5 mt-8 bg-current ${themeConfig.accent} opacity-50`}
           />
        </div>
      </div>
    </section>
  );
};

export default StorySection;
