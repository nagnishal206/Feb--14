import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { LetterData } from '../types';

interface LetterModalProps {
  letter: LetterData | null;
  onClose: () => void;
}

// --- TYPING COMPONENT ---
const TypingContent = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState('');
  // We use a ref to auto-scroll if text gets very long
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDisplayedText('');
    let index = 0;
    const speed = 35; // Typing speed

    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayedText((prev) => text.slice(0, index + 1));
        index++;
        
        // Optional: Auto-scroll to bottom as it types
        if (containerRef.current) {
          containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
      } else {
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text]);

  return (
    <div 
      ref={containerRef}
      className="font-handwriting text-xl leading-loose text-gray-800 h-full overflow-y-auto custom-scrollbar pr-2"
    >
      {displayedText.split('\n').map((paragraph, idx) => (
        <p key={idx} className={paragraph.trim() === '' ? 'h-4' : 'mb-2'}>
          {paragraph}
        </p>
      ))}
    </div>
  );
};

const LetterModal: React.FC<LetterModalProps> = ({ letter, onClose }) => {
  return (
    <AnimatePresence>
      {letter && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={onClose}
        >
          {/* FIXED SIZE CONTAINER 
             w-full max-w-3xl -> Width is constrained
             h-[450px] -> Height is FIXED (Constant size)
          */}
          <motion.div
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl h-[500px] md:h-[450px] bg-[#fff9c4] rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
            style={{ fontFamily: '"Lato", sans-serif' }}
          >
            
            {/* --- LEFT SIDE: IMAGE (CONSTANT) --- */}
            <div className="w-full md:w-5/12 h-40 md:h-full relative bg-pink-100 flex-shrink-0">
               <img 
                 src={letter.imageUrl} 
                 alt={letter.title}
                 // Your Zoom Fix is preserved here:
                 className={`w-full h-full ${letter.id === '3' ? 'object-contain bg-[#fff9c4]' : 'object-cover'}`}
               />
               
               {/* Optional: Overlay gradient only if object-cover */}
               {letter.id !== '3' && (
                 <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
               )}
            </div>

            {/* --- RIGHT SIDE: CONTENT (CONSTANT SPACE) --- */}
            <div className="flex-1 h-full p-8 md:p-10 flex flex-col relative">
              
               {/* Close Button (Inside the card, top right) */}
               <button 
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 text-pink-500 hover:text-pink-700 hover:bg-white/50 rounded-full transition-colors"
               >
                  <X size={24} />
               </button>

               {/* Title (Constant) */}
               <h2 className="font-cursive text-4xl text-pink-600 mb-6 flex-shrink-0">
                 {letter.title}
               </h2>
               
               {/* Typing Area (Fills the remaining empty space) */}
               <div className="flex-1 overflow-hidden min-h-0">
                 <TypingContent text={letter.content} />
               </div>

               {/* "Back" Button (Bottom Right, matching your image) */}
               <div className="mt-4 flex justify-end flex-shrink-0">
                  <button 
                    onClick={onClose}
                    className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-1.5 rounded-full font-bold text-sm shadow-md transition-transform hover:scale-105 active:scale-95"
                  >
                    Back
                  </button>
               </div>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LetterModal;