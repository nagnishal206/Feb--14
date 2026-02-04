import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Heart {
  id: number;
  left: number;
  delay: number;
  duration: number;
  scale: number;
}

const FloatingHearts: React.FC = () => {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    // Generate static set of hearts to avoid re-rendering flicker
    const newHearts: Heart[] = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // Random horizontal position %
      delay: Math.random() * 5,  // Random start delay
      duration: 5 + Math.random() * 5, // Random float duration
      scale: 0.5 + Math.random() * 0.8 // Random size
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ 
            y: '110vh', 
            x: `${heart.left}vw`, 
            opacity: 0,
            scale: heart.scale 
          }}
          animate={{ 
            y: '-10vh', 
            opacity: [0, 1, 1, 0] 
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear"
          }}
          className="absolute text-pink-300/40"
          style={{ fontSize: '2rem' }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;