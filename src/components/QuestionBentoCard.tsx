import React, { useState } from 'react';
import { QuizStep, QuizOption } from '../types';
import { soundEngine } from '../utils/audio';
import { CheckCircle2, ArrowRight, AlertCircle, Heart, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuestionBentoCardProps {
  step: QuizStep;
  currentStepIndex: number;
  totalSteps: number;
  onNext: () => void;
}

export function QuestionBentoCard({
  step,
  currentStepIndex,
  totalSteps,
  onNext
}: QuestionBentoCardProps) {
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ text: string; isCorrect: boolean } | null>(null);
  const [isAdvancing, setIsAdvancing] = useState(false);
  const [fugitiveOffset, setFugitiveOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [fugitiveAttempts, setFugitiveAttempts] = useState(0);

  // Trigger escape on the fugitive button
  const handleFugitiveDodge = () => {
    soundEngine.playDodge();
    
    // Generate random translate offsets within safe container bounds
    const angle = Math.random() * 2 * Math.PI;
    const distance = 80 + Math.random() * 90;
    const nextX = Math.cos(angle) * distance;
    const nextY = Math.sin(angle) * (distance * 0.6);

    setFugitiveOffset({ x: nextX, y: nextY });
    setFugitiveAttempts(prev => prev + 1);

    const funnyMessages = [
      "Opa! Esse botão fugiu porque sabe que a gente se ama! 😉",
      "Tentativa inválida: O seu amor pelo Samuel é forte demais!",
      "Esse botão tem medo de terminar! Tente a opção verdadeira ❤️",
      "Bloqueado pela física quântica do nosso amor! ✨",
      "Nem adianta tentar clicar no Não... o Sim é o nosso destino!"
    ];
    const randomMsg = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
    setFeedback({ text: randomMsg, isCorrect: false });
  };

  const handleSelectOption = (option: QuizOption, index: number) => {
    if (isAdvancing) return;

    if (option.fugitive) {
      handleFugitiveDodge();
      return;
    }

    setSelectedOptionIndex(index);

    if (option.correct) {
      soundEngine.playCorrect();
      setFeedback({
        text: option.feedback || "Resposta perfeita!",
        isCorrect: true
      });

      if (option.final) {
        // Step 24: Forgiveness granted!
        soundEngine.playRomanticFanfare();
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#f43f5e', '#ec4899', '#a855f7', '#6366f1']
        });
      }

      setIsAdvancing(true);
      setTimeout(() => {
        onNext();
        setSelectedOptionIndex(null);
        setFeedback(null);
        setIsAdvancing(false);
        setFugitiveOffset({ x: 0, y: 0 });
      }, 1200);
    } else {
      setFeedback({
        text: option.feedback || "Opa, não foi essa! Pense com carinho e tente de novo.",
        isCorrect: false
      });
    }
  };

  return (
    <div className="bg-[#18181b] border border-[#27272a] hover:border-zinc-700 transition-colors rounded-[28px] md:rounded-[36px] p-6 md:p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div>
        {/* Step Badge & Category Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-rose-500/15 border border-rose-500/30 text-rose-400">
              Etapa {currentStepIndex + 1} de {totalSteps}
            </span>
            <span className="text-zinc-500 font-medium text-xs hidden sm:inline">
              • {step.category}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-zinc-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>{step.title}</span>
          </div>
        </div>

        {/* Question Title */}
        <h2 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-white leading-tight tracking-tight mb-8">
          {step.question}
        </h2>

        {/* Options List */}
        <div className="space-y-3 relative z-10" id="options-container">
          {step.options.map((opt, idx) => {
            const isSelected = selectedOptionIndex === idx;
            const isFugitive = opt.fugitive;

            let buttonStyles = "bg-[#27272a]/60 border-[#3f3f46]/60 text-zinc-200 hover:bg-[#27272a] hover:border-rose-500/50 hover:text-white";

            if (isSelected && opt.correct) {
              buttonStyles = "bg-rose-500/20 border-rose-500 text-white shadow-[0_0_20px_rgba(244,63,94,0.3)]";
            } else if (isSelected && !opt.correct && !isFugitive) {
              buttonStyles = "bg-amber-500/15 border-amber-500/50 text-amber-200";
            }

            const fugitiveStyle = isFugitive
              ? {
                  transform: `translate(${fugitiveOffset.x}px, ${fugitiveOffset.y}px)`,
                  transition: 'transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  position: (fugitiveAttempts > 0 ? 'relative' : 'static') as React.CSSProperties['position'],
                  zIndex: 20
                }
              : {};

            return (
              <button
                key={idx}
                id={`quiz-option-${idx}`}
                onClick={() => handleSelectOption(opt, idx)}
                onMouseEnter={() => isFugitive && handleFugitiveDodge()}
                onTouchStart={() => isFugitive && handleFugitiveDodge()}
                style={fugitiveStyle}
                disabled={isAdvancing}
                className={`w-full text-left p-4 md:p-5 rounded-2xl border transition-all flex items-center justify-between group cursor-pointer ${buttonStyles}`}
              >
                <div className="flex items-center gap-3.5 pr-2">
                  <div className="w-7 h-7 rounded-xl bg-[#18181b] border border-[#3f3f46] group-hover:border-rose-400 group-hover:text-rose-400 flex items-center justify-center text-xs font-bold shrink-0 text-zinc-400 transition-colors">
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span className="font-semibold text-sm md:text-base leading-snug">
                    {opt.text}
                  </span>
                </div>

                <div className="shrink-0 flex items-center">
                  {isSelected && opt.correct ? (
                    <CheckCircle2 className="w-5 h-5 text-rose-400 animate-scale-in" />
                  ) : (
                    <div className="w-6 h-6 rounded-full border border-[#3f3f46] flex items-center justify-center text-zinc-400 group-hover:border-rose-400 group-hover:text-rose-400 transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Feedback Area */}
      <div className="mt-6 pt-4 border-t border-[#27272a] min-h-[52px] flex items-center justify-between">
        {feedback ? (
          <div
            className={`w-full p-3.5 rounded-2xl flex items-center gap-3 transition-all ${
              feedback.isCorrect
                ? 'bg-rose-500/15 border border-rose-500/30 text-rose-300'
                : 'bg-amber-500/10 border border-amber-500/25 text-amber-300'
            }`}
          >
            {feedback.isCorrect ? (
              <Heart className="w-4 h-4 text-rose-400 fill-rose-400 shrink-0 animate-pulse" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            )}
            <p className="text-xs md:text-sm font-medium leading-relaxed">
              {feedback.text}
            </p>
          </div>
        ) : (
          <div className="text-zinc-400 text-xs flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-rose-500/60 animate-ping"></span>
            <span>Selecione a opção que reflete a nossa história verdadeira.</span>
          </div>
        )}
      </div>
    </div>
  );
}
