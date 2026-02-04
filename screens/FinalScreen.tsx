import React from 'react';
import { motion } from 'framer-motion';

const FinalScreen: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
      className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center p-6 text-center"
    >
      {/* MAIN IMAGE CONTAINER */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="mb-8 relative"
      >
        {/* Soft Pink Glow behind the circle */}
        <div className="absolute inset-0 bg-pink-400 blur-3xl opacity-20 rounded-full"></div>
        
        {/* IMAGE: 
            - object-cover: Fills the circle completely (matches your reference)
            - rounded-full: Makes it a perfect circle
            - object-center: Centers the faces
        */}
        <img 
          src="/pic6.jpg" 
          alt="Us" 
          className="w-64 h-64 md:w-80 md:h-80 object-cover object-center rounded-full border-4 border-white shadow-[0_0_50px_rgba(236,72,153,0.5)] relative z-10"
        />
        
        {/* STATIC HEART EMOJI (No moving, no rotating) */}
        <motion.div 
          className="absolute -bottom-2 -right-2 text-6xl drop-shadow-md"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
        >
          ❤️
        </motion.div>
      </motion.div>

      {/* TEXT: I love you */}
      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="font-cursive text-6xl md:text-8xl text-pink-600 drop-shadow-md mb-4"
      >
        I love you
      </motion.h1>

      {/* TEXT: Today, tomorrow... */}
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="font-handwriting text-2xl md:text-3xl text-gray-600 max-w-lg"
      >
        Today, tomorrow, and forever.
      </motion.p>
    </motion.div>
  );
};

export default FinalScreen;