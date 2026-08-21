import { useState } from 'react';
import { QUIZ_STEPS } from './data/quizData';
import { HeaderNav } from './components/HeaderNav';
import { QuestionBentoCard } from './components/QuestionBentoCard';
import { ProgressBentoCard } from './components/ProgressBentoCard';
import { FinalDateBento } from './components/FinalDateBento';

export default function App() {
  // 0 to 23 are the 24 quiz steps, 24 is the 25th step (Final Date Screen)
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const totalSteps = QUIZ_STEPS.length + 1; // 24 questions + 1 date planner = 25 total stages

  const isFinalDateStage = currentStepIndex >= QUIZ_STEPS.length;
  const currentStep = !isFinalDateStage ? QUIZ_STEPS[currentStepIndex] : null;

  const handleNextStep = () => {
    setCurrentStepIndex((prev) => Math.min(prev + 1, QUIZ_STEPS.length));
  };

  const handleReset = () => {
    setCurrentStepIndex(0);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa] flex flex-col justify-between p-4 sm:p-6 md:p-8 font-sans selection:bg-rose-500 selection:text-white">
      {/* Container with standard bento max width */}
      <div className="w-full max-w-7xl mx-auto space-y-6 flex-1 flex flex-col">
        {/* Bento Header */}
        <HeaderNav
          currentStep={currentStepIndex}
          totalSteps={totalSteps}
          onReset={handleReset}
        />

        {/* Main Bento Area */}
        {!isFinalDateStage && currentStep ? (
          <main className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 items-start">
            {/* Primary Question Bento Card (2 columns on desktop) */}
            <div className="lg:col-span-2 h-full flex flex-col">
              <QuestionBentoCard
                step={currentStep}
                currentStepIndex={currentStepIndex}
                totalSteps={totalSteps}
                onNext={handleNextStep}
              />
            </div>

            {/* Side Bento Column (1 column with clean progress widget) */}
            <div className="space-y-6 flex flex-col">
              <ProgressBentoCard
                currentStep={currentStepIndex}
                totalSteps={totalSteps}
                category={currentStep.category}
              />
            </div>
          </main>
        ) : (
          <main className="flex-1">
            <FinalDateBento onRestart={handleReset} />
          </main>
        )}

        {/* Bento Footer */}
        <footer className="w-full bg-[#18181b] border border-[#27272a] rounded-[24px] px-6 py-4 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 gap-3 mt-6 shadow-lg">
          <div className="flex items-center gap-2">
            <span className="text-base">☯</span>
            <span>Samuel &amp; Nicole • Nossa História &amp; Nosso Equilíbrio</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-zinc-400">
            <span>Música Tema: <strong>Just The Two of Us</strong></span>
            <span>•</span>
            <span className="text-rose-400 font-semibold">Te amo infinito, Babe ❤️</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

