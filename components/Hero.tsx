import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, 50]);

  return (
    <motion.section 
      ref={targetRef}
      style={{ opacity }}
      className="relative min-h-screen flex items-center justify-center flex-col overflow-hidden px-6"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-soft-midnight via-purple-900/20 to-soft-midnight z-0" />
      
      {/* Abstract Hug Animation */}
      <motion.div 
        style={{ scale }}
        className="relative z-10 w-full max-w-2xl h-96 flex items-center justify-center mb-12"
      >
        {/* Left Arm/Blob */}
        <motion.div
          className="absolute w-64 h-64 bg-soft-peach/30 rounded-full blur-3xl mix-blend-screen"
          animate={{
            x: [-50, 20, -50],
            scale: [1, 1.1, 1],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        {/* Right Arm/Blob */}
        <motion.div
          className="absolute w-64 h-64 bg-soft-lavender/30 rounded-full blur-3xl mix-blend-screen"
          animate={{
            x: [50, -20, 50],
            scale: [1, 1.2, 1],
            rotate: [0, -10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        {/* Core Glow */}
        <motion.div
            className="absolute w-32 h-32 bg-white/40 rounded-full blur-2xl"
            animate={{
                scale: [0.8, 1.2, 0.8],
                opacity: [0.3, 0.6, 0.3]
            }}
            transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
            }}
        />
      </motion.div>

      {/* Hero Text */}
      <motion.div 
        style={{ y: textY }}
        className="relative z-20 text-center space-y-6"
      >
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="font-script text-6xl md:text-8xl lg:text-9xl text-soft-lavender drop-shadow-[0_0_15px_rgba(230,230,250,0.5)]"
        >
          A Digital Embrace
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          className="font-sans text-lg md:text-2xl text-soft-peach/80 font-light tracking-widest uppercase"
        >
          Feel the warmth. Share the love.
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
      >
        <div className="flex flex-col items-center gap-2">
            <span className="text-xs tracking-widest uppercase">Scroll for warmth</span>
            <motion.div 
                className="w-px h-12 bg-gradient-to-b from-white/0 via-white/50 to-white/0"
                animate={{ scaleY: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
            />
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Hero;
