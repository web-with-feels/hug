import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { HugState } from '../types';
import { generatePersonalizedHug } from '../services/geminiService';

const HugButton: React.FC = () => {
  const [hugState, setHugState] = useState<HugState>(HugState.IDLE);
  const [message, setMessage] = useState<string>("");

  const handleSendHug = async () => {
    setHugState(HugState.SENDING);
    
    // Simulate initial "warming up" delay for animation sync
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate message
    const aiMsg = await generatePersonalizedHug();
    setMessage(aiMsg);
    setHugState(HugState.SENT);
  };

  const resetHug = () => {
    setHugState(HugState.IDLE);
    setMessage("");
  };

  return (
    <>
      <div className="py-24 flex flex-col items-center justify-center relative z-20">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSendHug}
          disabled={hugState !== HugState.IDLE}
          className="group relative px-12 py-6 rounded-full bg-white/5 backdrop-blur-md border border-soft-peach/30 overflow-hidden transition-all duration-500 hover:border-soft-peach/60 hover:shadow-[0_0_30px_rgba(255,218,185,0.2)]"
        >
          {/* Button Background Fill Animation */}
          <span className="absolute inset-0 bg-gradient-to-r from-soft-peach/10 to-soft-lavender/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative flex items-center gap-4">
            <Heart className={`w-6 h-6 text-soft-peach transition-all duration-500 ${hugState === HugState.SENDING ? 'animate-pulse' : 'group-hover:scale-110'}`} fill="currentColor" />
            <span className="font-sans text-xl tracking-widest uppercase text-soft-peach/90">
              {hugState === HugState.SENDING ? "Gathering Love..." : "Receive a Hug"}
            </span>
          </div>
        </motion.button>
        <p className="mt-6 font-sans text-sm text-white/40 tracking-widest uppercase">Tap to feel my embrace</p>
      </div>

      {/* Full Screen Overlay */}
      <AnimatePresence>
        {hugState !== HugState.IDLE && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-soft-midnight/90 backdrop-blur-xl"
          >
             {/* Warmth Burst Background */}
             <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0.5, 1.5, 3], opacity: [0, 0.5, 0] }}
                transition={{ duration: 3, repeat: Infinity, repeatType: "loop" }}
                className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-soft-peach/20 to-soft-rose/20 blur-3xl"
             />

            <div className="relative z-10 max-w-4xl px-6 text-center">
              {hugState === HugState.SENDING ? (
                 <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center gap-8"
                 >
                    <Heart className="w-24 h-24 text-soft-peach animate-pulse" fill="currentColor" />
                    <p className="font-script text-4xl text-soft-peach/80">Connecting hearts...</p>
                 </motion.div>
              ) : (
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8 flex flex-col items-center"
                >
                    <div className="mb-4 flex justify-center">
                        <motion.div 
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <Heart className="w-24 h-24 md:w-32 md:h-32 text-soft-rose drop-shadow-[0_0_30px_rgba(250,219,216,0.6)]" fill="currentColor" />
                        </motion.div>
                    </div>
                    
                    <div className="font-script text-5xl md:text-7xl text-white leading-tight flex flex-wrap justify-center gap-x-3 md:gap-x-4 gap-y-2 max-w-3xl">
                        {message.split(" ").map((word, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{
                              duration: 1.2,
                              delay: i * 0.15 + 0.2,
                              ease: [0.2, 0.65, 0.3, 0.9],
                            }}
                            className="inline-block"
                          >
                            {word}
                          </motion.span>
                        ))}
                    </div>
                    
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: message.split(" ").length * 0.15 + 1, duration: 1 }}
                    >
                        <p className="font-sans text-lg text-white/50 tracking-widest mt-8">
                            YOU ARE LOVED
                        </p>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={resetHug}
                            className="mt-12 px-8 py-3 rounded-full border border-white/20 hover:bg-white/10 font-sans text-sm tracking-widest uppercase transition-colors"
                        >
                            Close Embrace
                        </motion.button>
                    </motion.div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default HugButton;