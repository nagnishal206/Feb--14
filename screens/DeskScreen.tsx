import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MailOpen, Heart } from 'lucide-react';
import { LetterData } from '../types';
import { LETTERS } from '../constants';
import LetterModal from '../components/LetterModal';

interface DeskScreenProps {
  onAllRead: () => void;
}

const DeskScreen: React.FC<DeskScreenProps> = ({ onAllRead }) => {
  const [readLetters, setReadLetters] = useState<string[]>([]);
  const [selectedLetter, setSelectedLetter] = useState<LetterData | null>(null);

  // Check if all letters are read to trigger final transition
  useEffect(() => {
    if (readLetters.length === LETTERS.length) {
      // Small delay before transitioning to final screen so the user sees the last letter fade
      const timer = setTimeout(() => {
        onAllRead();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [readLetters, onAllRead]);

  const handleLetterClick = (letter: LetterData) => {
    // If already read, don't open it again (optional, can be changed if you want re-reading)
    if (readLetters.includes(letter.id)) return;
    setSelectedLetter(letter);
  };

  const handleCloseModal = () => {
    if (selectedLetter && !readLetters.includes(selectedLetter.id)) {
      setReadLetters(prev => [...prev, selectedLetter.id]);
    }
    setSelectedLetter(null);
  };

  // Helper to determine initial animation based on edge position
  const getInitialPosition = (pos: string) => {
    switch (pos) {
      case 'top': return { y: '-100vh', opacity: 0 };
      case 'bottom': return { y: '100vh', opacity: 0 };
      case 'left': return { x: '-100vw', opacity: 0 };
      case 'right': return { x: '100vw', opacity: 0 };
      default: return { opacity: 0 };
    }
  };

  return (
    <div className="relative z-10 w-full min-h-screen flex items-center justify-center p-4">
      
      {/* Grid Layout for Letters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
        {LETTERS.map((letter, index) => {
          const isRead = readLetters.includes(letter.id);
          
          // REMOVED: "if (isRead) return null;" -> Now we render it regardless!

          return (
            <motion.div
              key={letter.id}
              initial={getInitialPosition(letter.startPosition)}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{ 
                type: 'spring', 
                duration: 1.5, 
                bounce: 0.3,
                delay: index * 0.2 
              }}
              className="flex justify-center items-center"
            >
              <motion.button
                onClick={() => handleLetterClick(letter)}
                whileHover={!isRead ? { scale: 1.05, rotate: 2 } : {}}
                whileTap={!isRead ? { scale: 0.95 } : {}}
                // If read, reduce opacity to 0.5 (faded) and disable clicking
                className={`relative w-full max-w-sm aspect-[4/3] bg-white rounded-xl shadow-lg border-2 border-pink-100 flex flex-col items-center justify-center group overflow-hidden transition-all duration-500
                  ${isRead ? 'opacity-50 grayscale cursor-default' : 'cursor-pointer hover:shadow-xl'}
                `}
              >
                {/* Envelope Texture */}
                <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#fce7f3_10px,#fce7f3_20px)] opacity-30"></div>
                
                {/* Decorative Stamp */}
                <div className="absolute top-4 right-4 w-12 h-14 border-4 border-dotted border-pink-300 bg-pink-50 flex items-center justify-center rotate-6">
                  <Heart className={`w-6 h-6 ${isRead ? 'text-gray-300' : 'text-pink-400'}`} fill="currentColor" />
                </div>

                <MailOpen className={`w-16 h-16 mb-4 transition-colors ${isRead ? 'text-gray-300' : 'text-pink-400 group-hover:text-pink-600'}`} />
                
                <h3 className={`font-handwriting text-3xl relative z-10 ${isRead ? 'text-gray-400' : 'text-gray-800'}`}>
                  {letter.title}
                </h3>
                
                {!isRead && (
                  <div className="mt-2 text-xs font-bold text-pink-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    Click to Read
                  </div>
                )}
                
                {isRead && (
                   <div className="mt-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                    Read
                  </div>
                )}
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      <LetterModal 
        letter={selectedLetter} 
        onClose={handleCloseModal} 
      />
    </div>
  );
};

export default DeskScreen;