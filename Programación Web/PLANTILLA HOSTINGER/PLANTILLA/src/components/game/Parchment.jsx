import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HopscotchSquare from '@/components/game/HopscotchSquare';

const StoryStep = ({ stepData, isActive, isUnlocked }) => {
  const stepRef = useRef(null);

  useEffect(() => {
    if (isActive) {
      stepRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [isActive]);

  const isCasilla = stepData.type === 'casilla' || stepData.type === 'advertencia';

  return (
    <motion.div
      ref={stepRef}
      initial={{ opacity: 0.5 }}
      animate={{ opacity: isActive ? 1 : 0.6 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col md:flex-row items-center gap-8 w-full max-w-4xl mx-auto py-12"
    >
      {isCasilla ? (
        <HopscotchSquare
          number={stepData.step}
          isUnlocked={isUnlocked}
          imageUrl={stepData.imageUrl}
        />
      ) : (
        <div className="w-24 md:w-32 flex-shrink-0" />
      )}

      <div className="flex-1 w-full">
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="story-text-container"
            >
              <h2 className="font-handwriting text-3xl md:text-4xl font-bold mb-4 text-yellow-300">
                {stepData.title}
              </h2>
              <div className="font-serif text-white/80 text-lg leading-relaxed whitespace-pre-wrap">
                {stepData.content}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default StoryStep;