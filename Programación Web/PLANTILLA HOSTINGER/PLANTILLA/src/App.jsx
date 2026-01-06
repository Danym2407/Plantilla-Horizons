import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Toaster } from '@/components/ui/toaster';
import FloatingButterflies from '@/components/game/FloatingButterflies';
import HopscotchLayout from '@/components/game/Hopscotch';
import { storySteps } from '@/data/story';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, AlertTriangle as TriangleAlert } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const Navigation = ({ onPrev, onNext, isFirst, isLast }) => {
  return (
    <>
      <AnimatePresence>
        {!isFirst && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="nav-button left-4 md:left-8"
          >
            <Button onClick={onPrev} disabled={isFirst} variant="ghost" size="icon" className="w-full h-full">
              <ChevronLeft className="w-8 h-8" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {!isLast && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="nav-button right-4 md:right-8"
          >
            <Button onClick={onNext} disabled={isLast} variant="ghost" size="icon" className="w-full h-full">
              <ChevronRight className="w-8 h-8" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

function App() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [showWarning, setShowWarning] = useState(false);

  const handleNext = () => {
    const currentStepNumber = storySteps[activeStepIndex]?.step;
    if (currentStepNumber === 3 && !showWarning) {
      setShowWarning(true);
    } else {
      setActiveStepIndex(prev => Math.min(prev + 1, storySteps.length - 1));
    }
  };

  const handlePrev = () => {
    setActiveStepIndex(prev => Math.max(prev - 1, 0));
    setShowWarning(false);
  };
  
  const proceedToWarning = () => {
      setActiveStepIndex(prev => prev + 1);
  }

  const isLastStep = activeStepIndex === storySteps.length - 1;

  return (
    <>
      <Helmet>
        <title>El Circo de las Mariposas</title>
        <meta name="description" content="Una rayuela interactiva sobre recuerdos, decisiones y transformación." />
      </Helmet>
      <main className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 overflow-hidden">
        <FloatingButterflies />
        
        <div className="relative z-10 w-full">
          <HopscotchLayout 
            storySteps={storySteps} 
            activeStepIndex={activeStepIndex}
            showWarning={showWarning}
            onProceed={proceedToWarning}
          />
        </div>

        <Navigation 
          onPrev={handlePrev}
          onNext={handleNext}
          isFirst={activeStepIndex === 0}
          isLast={isLastStep}
        />
      </main>
      <Toaster />
    </>
  );
}

export default App;