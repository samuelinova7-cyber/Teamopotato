import { useState, useId } from 'react';
import { DATE_EXPERIENCES } from '../data/quizData';
import { DateChoice } from '../types';
import { soundEngine } from '../utils/audio';
import {
  Calendar,
  Sparkles,
  Heart,
  CheckCircle2,
  Share2,
  PartyPopper,
  MessageCircle,
  Clock,
  MapPin,
  Flame,
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FinalDateBentoProps {
  onRestart: () => void;
}

export function FinalDateBento({ onRestart }: FinalDateBentoProps) {
  // Today's date in YYYY-MM-DD format to lock datepicker min attribute
  const today = new Date().toISOString().split('T')[0];
  const dateInputId = useId();
  const notesInputId = useId();

  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedExperience, setSelectedExperience] = useState<DateChoice | null>(null);
  const [customNote, setCustomNote] = useState<string>('');
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSelectExperience = (exp: DateChoice) => {
    setSelectedExperience(exp);
    setValidationError(null);
    soundEngine.playCorrect();
  };

  const handleConfirmDate = () => {
    if (!selectedDate) {
      setValidationError("Por favor, selecione uma data no calendário para o nosso encontro!");
      return;
    }

    if (!selectedExperience) {
      setValidationError("Por favor, escolha uma das 4 opções especiais de programa!");
      return;
    }

    setValidationError(null);
    setIsConfirmed(true);

    // Audio & Confetti burst
    soundEngine.playRomanticFanfare();
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#f43f5e', '#ec4899', '#a855f7', '#3b82f6', '#10b981']
    });

    // Secondary confetti stream
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });
    }, 400);
  };

  // Format date to DD/MM/YYYY
  const formatDisplayDate = (isoDate: string) => {
    if (!isoDate) return '';
    const [year, month, day] = isoDate.split('-');
    return `${day}/${month}/${year}`;
  };

  // Build WhatsApp share URL directly with Samuel's number (41 99800-9320)
  const generateWhatsAppMessage = () => {
    if (!selectedExperience || !selectedDate) return '';
    const dateFormatted = formatDisplayDate(selectedDate);
    const message = `Oi Samuel! ❤️ Eu fiz o quiz, aceitei o seu pedido de perdão e escolhi o nosso Date:\n\n✨ Programa: ${selectedExperience.title} (${selectedExperience.icon})\n📅 Data: ${dateFormatted}${customNote ? `\n📝 Mensagem especial: "${customNote}"` : ''}\n\nMal posso esperar para te ver e celebrar a nossa sintonia ao som de Just The Two of Us! ☯`;
    return `https://api.whatsapp.com/send?phone=5541998009320&text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="space-y-6">
      {/* Top Hero Bento Card: Love declaration & Victory badge */}
      <div className="bg-[#18181b] border border-[#27272a] hover:border-zinc-700 transition-colors rounded-[28px] md:rounded-[36px] p-6 md:p-10 relative overflow-hidden shadow-2xl">
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#27272a]">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500 via-pink-500 to-indigo-600 flex items-center justify-center text-3xl shadow-xl shadow-rose-500/25 border border-white/20">
              💖
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Perdão Concedido
                </span>
                <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">
                  Etapa 25 de 25
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mt-1">
                Minha celebridade, minha Babe, Nicole.
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="bg-[#27272a]/70 border border-[#3f3f46]/50 px-4 py-2.5 rounded-2xl text-xs font-semibold text-zinc-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Plano VIP Inesquecível</span>
            </div>
          </div>
        </div>

        {/* Romantic Letter Box */}
        <div className="mt-6 bg-[#27272a]/40 border border-[#3f3f46]/40 p-5 md:p-6 rounded-2xl md:rounded-3xl leading-relaxed text-zinc-200 text-sm md:text-base">
          <p className="mb-3">
            Você é a pessoa mais incrível, forte, linda e importante da minha vida. Obrigado por me perdoar, por ser o meu equilíbrio exato (como o nosso <strong className="text-white font-bold">Yin Yang ☯</strong>) e por trilhar essa vida comigo ao som de <span className="text-rose-400 font-bold italic">&ldquo;Just The Two of Us&rdquo;</span>.
          </p>
          <p className="text-zinc-400 text-xs md:text-sm">
            Para selar esse recomeço da melhor forma, reservei este momento exclusivo para você definir a nossa celebração a dois. Escolha abaixo a data e a experiência que você mais deseja!
          </p>
        </div>
      </div>

      {!isConfirmed ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column (2 spans): 4 Date Experiences */}
          <div className="lg:col-span-2 bg-[#18181b] border border-[#27272a] rounded-[28px] md:rounded-[32px] p-6 md:p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-rose-400 text-[10px] font-bold uppercase tracking-widest block mb-1">
                    Passo 1 de 2
                  </span>
                  <h3 className="text-lg md:text-xl font-bold text-white tracking-tight">
                    Escolha a Experiência do Encontro
                  </h3>
                </div>
                <span className="text-zinc-500 text-xs font-medium">4 opções exclusivas</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                {DATE_EXPERIENCES.map((exp) => {
                  const isSelected = selectedExperience?.id === exp.id;
                  return (
                    <div
                      key={exp.id}
                      id={`date-option-${exp.id}`}
                      onClick={() => handleSelectExperience(exp)}
                      className={`p-5 rounded-2xl md:rounded-3xl border transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                        isSelected
                          ? 'bg-rose-500/15 border-rose-500 shadow-[0_0_24px_rgba(244,63,94,0.25)]'
                          : 'bg-[#27272a]/50 border-[#3f3f46]/50 hover:border-zinc-500 hover:bg-[#27272a]'
                      }`}
                    >
                      {/* Active indicator badge */}
                      {isSelected && (
                        <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-md">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </div>
                      )}

                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl">{exp.icon}</span>
                          <span className="px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider bg-[#18181b] border border-zinc-700 text-zinc-300">
                            {exp.badge}
                          </span>
                        </div>

                        <h4 className="text-white font-bold text-base tracking-tight mb-1 group-hover:text-rose-400 transition-colors">
                          {exp.title}
                        </h4>
                        <p className="text-zinc-400 text-xs leading-relaxed mb-3">
                          {exp.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-zinc-800/80 space-y-1">
                        {exp.highlights.slice(0, 2).map((item, idx) => (
                          <div key={idx} className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                            <span className="w-1 h-1 rounded-full bg-rose-400" />
                            <span className="truncate">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Date Picker & Customization */}
          <div className="bg-[#18181b] border border-[#27272a] rounded-[28px] md:rounded-[32px] p-6 md:p-8 flex flex-col justify-between shadow-xl">
            <div className="space-y-6">
              <div>
                <span className="text-rose-400 text-[10px] font-bold uppercase tracking-widest block mb-1">
                  Passo 2 de 2
                </span>
                <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-rose-400" />
                  Agendar o Dia
                </h3>
                <p className="text-zinc-400 text-xs mt-1">
                  Selecione o melhor dia a partir de hoje:
                </p>
              </div>

              {/* Date Input with min constraint */}
              <div className="space-y-2">
                <label
                  htmlFor={dateInputId}
                  className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider"
                >
                  Data do Date:
                </label>
                <div className="relative">
                  <input
                    type="date"
                    id={dateInputId}
                    min={today}
                    value={selectedDate}
                    onChange={(e) => {
                      setSelectedDate(e.target.value);
                      setValidationError(null);
                    }}
                    className="w-full bg-[#27272a] border border-[#3f3f46] focus:border-rose-500 rounded-2xl p-3.5 text-white text-sm focus:outline-none transition-colors"
                  />
                </div>
                {selectedDate && (
                  <p className="text-xs text-rose-400 font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Data escolhida: <strong>{formatDisplayDate(selectedDate)}</strong>
                  </p>
                )}
              </div>

              {/* Custom message / wishes */}
              <div className="space-y-2">
                <label
                  htmlFor={notesInputId}
                  className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider"
                >
                  Desejo ou observação especial (opcional):
                </label>
                <textarea
                  id={notesInputId}
                  rows={3}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Ex: Quero aquele sashimi maçaricado, ou que a gente assista uma comédia romântica..."
                  className="w-full bg-[#27272a] border border-[#3f3f46] focus:border-rose-500 rounded-2xl p-3 text-white text-xs placeholder:text-zinc-500 focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Validation alert */}
              {validationError && (
                <div className="p-3 bg-amber-500/15 border border-amber-500/30 rounded-2xl text-amber-300 text-xs flex items-center gap-2">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-[#27272a]">
              <button
                id="confirm-date-btn"
                onClick={handleConfirmDate}
                className="w-full bg-gradient-to-r from-rose-500 via-pink-500 to-indigo-600 hover:opacity-95 text-white font-bold py-4 px-6 rounded-2xl shadow-xl shadow-rose-500/25 transition-all flex items-center justify-center gap-2 text-sm md:text-base cursor-pointer transform active:scale-98"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Confirmar meu Date com o Samuel ❤️</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Confirmed Voucher / VIP Ticket Bento View */
        <div className="bg-[#18181b] border-2 border-rose-500/50 rounded-[28px] md:rounded-[36px] p-6 md:p-10 shadow-2xl relative overflow-hidden">
          {/* Glow backdrop */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-rose-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center max-w-2xl mx-auto space-y-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-tr from-rose-500 to-pink-500 text-white shadow-2xl shadow-rose-500/40 animate-bounce">
              <PartyPopper className="w-10 h-10" />
            </div>

            <div>
              <span className="px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-rose-500/20 text-rose-300 border border-rose-500/40">
                ✨ Voucher VIP de Date Confirmado ✨
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight mt-3">
                Nosso Encontro Está Oficialmente Marcado!
              </h2>
              <p className="text-zinc-300 text-sm md:text-base mt-2">
                Obrigado por ser a mulher da minha vida, Nicole. Esse dia será completamente inesquecível!
              </p>
            </div>

            {/* Ticket Card Details */}
            <div className="bg-[#27272a]/80 border border-[#3f3f46] rounded-3xl p-6 text-left space-y-4 shadow-inner">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-700/60">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-rose-400">
                    Experiência Selecionada
                  </span>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2 mt-0.5">
                    <span>{selectedExperience?.icon}</span>
                    <span>{selectedExperience?.title}</span>
                  </h3>
                </div>

                <div className="bg-[#18181b] border border-zinc-700 px-4 py-2 rounded-2xl">
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 block">
                    Data Agendada
                  </span>
                  <span className="text-sm font-bold text-rose-400 flex items-center gap-1.5 mt-0.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDisplayDate(selectedDate)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-zinc-300">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Casal: <strong>Nicole &amp; Samuel</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  <span>Ambiente: <strong>Exclusivo &amp; Romântico</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-rose-400" />
                  <span>Trilha: <strong>Just The Two of Us</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span>Garantia: <strong>100% Amor &amp; Cuidado</strong></span>
                </div>
              </div>

              {customNote && (
                <div className="pt-3 border-t border-zinc-700/60 bg-[#18181b]/60 p-3 rounded-2xl">
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 block mb-1">
                    Recadinho da Nicole:
                  </span>
                  <p className="text-xs text-zinc-200 italic">&ldquo;{customNote}&rdquo;</p>
                </div>
              )}
            </div>

            {/* Action Buttons: WhatsApp Share & Re-customize */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={generateWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Enviar Escolha para o WhatsApp do Samuel</span>
                <Share2 className="w-4 h-4" />
              </a>

              <button
                onClick={() => setIsConfirmed(false)}
                className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-[#27272a] hover:bg-[#3f3f46] text-zinc-300 font-semibold text-xs border border-[#3f3f46] transition-all cursor-pointer"
              >
                Alterar Detalhes do Date
              </button>

              <button
                onClick={onRestart}
                className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-[#27272a] hover:bg-[#3f3f46] text-zinc-400 hover:text-zinc-200 font-semibold text-xs border border-[#3f3f46] transition-all cursor-pointer"
              >
                Rever o Quiz do Começo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
