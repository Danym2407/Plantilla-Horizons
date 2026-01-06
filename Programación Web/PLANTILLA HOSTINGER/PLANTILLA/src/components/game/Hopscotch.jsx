import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HopscotchSquare from '@/components/game/HopscotchSquare';
import { storySteps } from '@/data/story';
import { Button } from '@/components/ui/button';
import { AlertTriangle as TriangleAlert } from 'lucide-react';

const HopscotchLayout = ({ activeStepIndex, showWarning, onProceed }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      const activeElement = containerRef.current.querySelector(`[data-step-id="${activeStepIndex}"]`);
      if (activeElement) {
        activeElement.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
          inline: 'center'
        });
      }
    }
  }, [activeStepIndex]);

  const introSteps = storySteps.filter(step => step.type === 'intro' || step.type === 'rules');
  const gameSteps = storySteps.filter(step => step.type === 'casilla');

  const activeStepData = storySteps[activeStepIndex];
  const isIntroActive = activeStepData.type === 'intro' || activeStepData.type === 'rules';

  const getStepLayout = (step, index, isUnlocked, isActive) => {
    const layoutClasses = [
      'col-start-2', // Step 1
      'col-start-2', // Step 2
      'col-start-2', // Step 3
      'col-start-1', // Step 4 (Encrucijada-Left)
      'col-start-3', // Step 5 (Encrucijada-Right)
      'col-start-2', // Step 6
      'col-start-2', // Step 7
      'col-start-2', // Step 8
    ];
    return (
      <div key={step.step} data-step-id={storySteps.indexOf(step)} className={`relative flex flex-col items-center justify-center gap-4 ${layoutClasses[index]} py-4`}>
        <HopscotchSquare
          number={step.step}
          isUnlocked={isUnlocked}
          imageUrl={step.imageUrl}
          isActive={isActive}
        />
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="story-text-container w-full max-w-sm text-center"
            >
              <h2 className="font-handwriting text-2xl font-bold mb-2 text-pink-300">
                {step.title}
              </h2>
              <p className="font-serif text-white/80 text-sm leading-relaxed whitespace-pre-wrap">
                {step.content}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  const warningStep = storySteps.find(s => s.type === 'advertencia');

  return (
    <div ref={containerRef} className="w-full h-screen flex items-center justify-center overflow-auto">
      <AnimatePresence>
        {isIntroActive && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="story-text-container max-w-2xl mx-auto p-8"
          >
            <h2 className="font-handwriting text-3xl md:text-4xl font-bold mb-4 text-pink-300">
              {activeStepData.title}
            </h2>
            <div className="font-serif text-white/80 text-lg leading-relaxed whitespace-pre-wrap">
              {activeStepData.content}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {!isIntroActive && (
        <div className="grid grid-cols-3 gap-y-4 w-full max-w-lg">
          {gameSteps.map((step, index) => {
            const stepIndexInAll = storySteps.indexOf(step);
            const isActive = stepIndexInAll === activeStepIndex;
            const isUnlocked = stepIndexInAll <= activeStepIndex;
            return getStepLayout(step, index, isUnlocked, isActive);
          })}
          
           {showWarning && warningStep && (
            <div className="col-span-3 flex flex-col items-center justify-center gap-4 py-8">
               <motion.div
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.5, delay: 0.2 }}
                 className="story-text-container w-full max-w-md text-center"
               >
                 <h2 className="font-handwriting text-3xl font-bold mb-2 text-yellow-300">
                   {warningStep.title}
                 </h2>
                 <p className="font-serif text-white/80 text-md leading-relaxed whitespace-pre-wrap">
                   {warningStep.content}
                 </p>
               </motion.div>
               <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.5 }}
               >
                <Button onClick={onProceed} size="lg" className="mt-4 bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold">
                  <TriangleAlert className="mr-2 h-5 w-5 animate-pulse" />
                  Entrar a la Encrucijada
                </Button>
               </motion.div>
            </div>
           )}
        </div>
      )}
    </div>
  );
};

export default HopscotchLayout;