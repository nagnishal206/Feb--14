import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppScreen } from './types';
import FloatingHearts from './components/FloatingHearts';
import MusicControl from './components/MusicControl';
import IntroScreen from './screens/IntroScreen';
import DeskScreen from './screens/DeskScreen';
import FinalScreen from './screens/FinalScreen';

function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('intro');
  const [musicState, setMusicState] = useState({ isPlaying: false, isMuted: false });

  const handleStart = () => {
    setMusicState(prev => ({ ...prev, isPlaying: true }));
    setCurrentScreen('desk');
  };

  const handleAllRead = () => {
    setCurrentScreen('final');
  };

  const toggleMute = () => {
    setMusicState(prev => ({ ...prev, isMuted: !prev.isMuted }));
  };

  return (
    <div className="relative min-h-screen w-full bg-pink-50 overflow-hidden text-slate-800">
      
      {/* Global Background Effects */}
      <FloatingHearts />
      
      {/* Music Controller */}
      <MusicControl 
        isPlaying={musicState.isPlaying} 
        isMuted={musicState.isMuted} 
        toggleMute={toggleMute} 
      />

      {/* Screen Orchestration */}
      <AnimatePresence mode="wait">
        
        {currentScreen === 'intro' && (
          <motion.div
            key="intro"
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <IntroScreen onStart={handleStart} />
          </motion.div>
        )}

        {currentScreen === 'desk' && (
          <motion.div
            key="desk"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <DeskScreen onAllRead={handleAllRead} />
          </motion.div>
        )}

        {currentScreen === 'final' && (
          <motion.div
            key="final"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <FinalScreen />
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}

export default App;