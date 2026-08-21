import { Sparkles, Trophy, Heart, CheckCircle2 } from 'lucide-react';

interface ProgressBentoCardProps {
  currentStep: number;
  totalSteps: number;
  category: string;
}

export function ProgressBentoCard({ currentStep, totalSteps, category }: ProgressBentoCardProps) {
  const percentage = Math.round(((currentStep + 1) / totalSteps) * 100);
  const strokeDashoffset = 251.2 - (251.2 * percentage) / 100;

  return (
    <div className="bg-[#18181b] border border-[#27272a] hover:border-zinc-700 transition-colors rounded-[28px] md:rounded-[32px] p-6 flex flex-col justify-between relative overflow-hidden shadow-xl">
      <div className="flex justify-between items-start">
        <div>
          <span className="text-zinc-400 text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            Progresso da Jornada
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl md:text-4xl font-black tracking-tight text-white">
              {currentStep + 1}
            </span>
            <span className="text-zinc-500 text-sm font-semibold">/ {totalSteps}</span>
          </div>
        </div>

        <div className="px-3 py-1 bg-rose-500/10 border border-rose-500/20 rounded-full text-[10px] font-bold text-rose-400">
          {percentage}% COMPLETO
        </div>
      </div>

      <div className="my-5 flex items-center justify-between gap-4">
        {/* Radial meter */}
        <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle
              className="text-zinc-800"
              strokeWidth="10"
              stroke="currentColor"
              fill="transparent"
              r="40"
              cx="50"
              cy="50"
            />
            <circle
              className="text-rose-500 transition-all duration-500 ease-out"
              strokeWidth="10"
              strokeDasharray="251.2"
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              r="40"
              cx="50"
              cy="50"
            />
          </svg>
          <span className="absolute text-sm font-black tracking-tighter text-white">
            {percentage}%
          </span>
        </div>

        <div className="flex-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
            Fase Atual
          </div>
          <p className="text-base font-bold text-white tracking-tight truncate">
            {category}
          </p>
          <div className="flex items-center gap-1.5 text-xs text-rose-400 mt-1.5 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Passo a passo com amor</span>
          </div>
        </div>
      </div>

      {/* Progress horizontal line */}
      <div className="space-y-2">
        <div className="w-full bg-zinc-800/80 h-2.5 rounded-full overflow-hidden p-0.5 border border-zinc-700/50">
          <div
            className="bg-gradient-to-r from-rose-500 via-pink-500 to-indigo-500 h-full rounded-full transition-all duration-500 shadow-[0_0_12px_rgba(244,63,94,0.6)]"
            style={{ width: `${percentage}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            {currentStep + 1} etapas concluídas
          </span>
          <span className="flex items-center gap-1 text-rose-400 font-semibold">
            <Heart className="w-3 h-3 fill-rose-400" />
            Date no final
          </span>
        </div>
      </div>
    </div>
  );
}

