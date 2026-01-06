
import React from 'react';
import { motion } from 'framer-motion';

const FloatingButterflies = () => {
  const butterflies = Array.from({ length: 15 });

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {butterflies.map((_, i) => {
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;
        const size = Math.random() * 20 + 15;
        const colors = ['#ffadad', '#ffd6a5', '#fdffb6', '#caffbf', '#9bf6ff', '#a0c4ff', '#bdb2ff', '#ffc6ff'];
        const color = colors[Math.floor(Math.random() * colors.length)];

        return (
          <motion.div
            key={i}
            className="absolute"
            style={{
              color,
              fontSize: `${size}px`,
              textShadow: `0 0 8px ${color}aa`,
            }}
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: window.innerHeight + 100,
              rotate: Math.random() * 360
            }}
            animate={{ 
              y: -100,
              x: [null, Math.random() * window.innerWidth, Math.random() * window.innerWidth, Math.random() * window.innerWidth],
              rotate: [null, Math.random() * 180 - 90, Math.random() * 180 - 90, Math.random() * 180 - 90],
            }}
            transition={{ 
              duration,
              delay,
              repeat: Infinity,
              repeatType: 'loop',
              ease: 'linear'
            }}
          >
            🦋
          </motion.div>
        );
      })}
    </div>
  );
};

export default FloatingButterflies;
