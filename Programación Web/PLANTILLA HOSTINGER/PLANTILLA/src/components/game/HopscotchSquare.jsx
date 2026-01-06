import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const HopscotchSquare = ({ number, isUnlocked, imageUrl, isActive, className = '' }) => {
  const gradients = [
    'from-pink-400 to-yellow-300',
    'from-green-300 to-blue-400',
    'from-purple-400 to-indigo-400',
    'from-red-400 to-orange-400',
    'from-teal-300 to-cyan-400',
    'from-rose-400 to-fuchsia-400',
    'from-lime-300 to-emerald-400',
    'from-sky-300 to-violet-400',
  ];
  const gradient = gradients[number % gradients.length];

  return (
    <motion.div
      animate={{ scale: isActive ? 1.1 : 1, y: isActive ? -10 : 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={cn(
        'hopscotch-square relative overflow-hidden',
        { 'ring-4 ring-offset-4 ring-offset-transparent ring-white': isActive },
        className
      )}
    >
      <AnimatePresence>
        {!isUnlocked && (
          <motion.div
            key="locked"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={cn('absolute inset-0 flex items-center justify-center bg-gradient-to-br', gradient)}
          >
            <span className="font-handwriting text-5xl md:text-6xl font-bold text-white" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
              {number}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {isUnlocked && (
          <motion.img
            key="unlocked"
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            src={imageUrl}
            alt={`Imagen para la casilla ${number}`}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default HopscotchSquare;