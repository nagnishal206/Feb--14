import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Heart } from 'lucide-react';

interface IntroScreenProps {
  onStart: () => void;
}

const IntroScreen: React.FC<IntroScreenProps> = ({ onStart }) => {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen w-full px-4 overflow-hidden">
      
      {/* Container to group Button and Text Side-by-Side */}
      <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
        
        {/* 1. Main Center Button */}
        <motion.button
          onClick={onStart}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="relative group bg-white p-8 rounded-full shadow-[0_0_40px_rgba(236,72,153,0.3)] hover:shadow-[0_0_60px_rgba(236,72,153,0.5)] transition-shadow duration-500 z-20 flex-shrink-0"
        >
          <div className="absolute inset-0 rounded-full border-2 border-pink-200 animate-ping opacity-20"></div>
          <div className="flex flex-col items-center gap-2">
            <Mail className="w-16 h-16 text-pink-500 stroke-[1.5]" />
            {/* Added whitespace-nowrap to button text too just in case */}
            <span className="font-cursive text-2xl text-pink-600 whitespace-nowrap">Tap to open</span>
          </div>
        </motion.button>

        {/* 2. Text (Beside the button, ONE LINE) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          // Removed max-w-[200px] so it can expand
          className="z-10 text-center md:text-left"
        >
          {/* Added 'whitespace-nowrap' to force single line */}
          <p className="font-handwriting text-3xl md:text-5xl text-pink-600 drop-shadow-sm whitespace-nowrap">
            Something from my heart...
            <span className="inline-block ml-2 animate-pulse">❤️</span>
          </p>
        </motion.div>

      </div>

      {/* Background Animated Letters Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10 opacity-30">
         <motion.div 
            animate={{ x: [-100, 100], y: [-50, 50], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
            className="absolute top-1/4 left-1/4"
         >
           <Mail className="w-24 h-24 text-pink-200" />
         </motion.div>
         <motion.div 
            animate={{ x: [100, -100], y: [50, -50], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 12, repeat: Infinity, repeatType: "reverse", delay: 1 }}
            className="absolute bottom-1/4 right-1/4"
         >
           <Heart className="w-32 h-32 text-pink-200" />
         </motion.div>
      </div>

    </div>
  );
};

export default IntroScreen;