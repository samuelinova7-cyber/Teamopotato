import { Volume2, VolumeX, Sparkles, Heart } from 'lucide-react';
import { useState } from 'react';
import { soundEngine } from '../utils/audio';

interface HeaderNavProps {
  currentStep: number;
  totalSteps: number;
  onReset: () => void;
}

export function HeaderNav({ currentStep, totalSteps, onReset }: HeaderNavProps) {
  const [isMuted, setIsMuted] = useState(soundEngine.getMuted());

  const handleToggleMute = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
  };

  return (
    <header className="w-full bg-[#18181b] border border-[#27272a] rounded-[24px] md:rounded-[32px] p-4 md:px-8 md:py-5 flex items-center justify-between shadow-2xl backdrop-blur-md">
      {/* Left side: Brand / Avatar */}
      <div className="flex items-center gap-3 md:gap-4">
        <div className="relative">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-gradient-to-tr from-rose-500 via-pink-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-rose-500/25 border border-white/15 text-white font-bold text-base md:text-lg">
            ☯
          </div>
          <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-[#18181b] rounded-full animate-pulse"></span>
        </div>

        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-white font-bold text-sm md:text-base tracking-tight flex items-center gap-1.5">
              Para a minha Babe, Nicole
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500 inline-block animate-bounce" />
            </h1>
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-rose-500/10 text-rose-400 border border-rose-500/20">
              Especial
            </span>
          </div>
          <p className="text-zinc-400 text-xs flex items-center gap-1">
            <span>De: Samuel</span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400">Nossa Linha do Tempo</span>
          </p>
        </div>
      </div>

      {/* Right side: Audio controls, reset, step indicator */}
      <div className="flex items-center gap-2 md:gap-3">
        <div className="hidden lg:flex items-center gap-2 bg-[#27272a]/60 border border-[#3f3f46]/40 px-3.5 py-1.5 rounded-xl">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-zinc-300 text-xs font-medium">Status: Amor em Sintonia</span>
        </div>

        <button
          id="audio-toggle-btn"
          onClick={handleToggleMute}
          title={isMuted ? "Ativar som dos efeitos" : "Mutar efeitos sonoros"}
          className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-[#27272a] hover:bg-[#3f3f46] border border-[#3f3f46] text-zinc-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-zinc-400" /> : <Volume2 className="w-4 h-4 text-rose-400" />}
        </button>

        {currentStep > 0 && (
          <button
            id="restart-quiz-btn"
            onClick={onReset}
            className="px-3 py-2 text-xs font-semibold text-zinc-400 hover:text-zinc-200 bg-[#27272a]/80 hover:bg-[#27272a] border border-[#3f3f46] rounded-xl transition-all cursor-pointer"
          >
            Reiniciar
          </button>
        )}
      </div>
    </header>
  );
}
