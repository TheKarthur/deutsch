import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Verb } from '../data/verbs';
import { Volume2, CheckCircle, XCircle, Star, Flame, Trophy, Scissors } from 'lucide-react';

interface FlashcardProps {
  verb: Verb;
  onNext: () => void;
  onPrev: () => void;
  onKnow: (verbId: string) => void;
  onDontKnow: (verbId: string) => void;
  isLearned: boolean;
  isFavorite: boolean;
  onToggleFavorite: (verbId: string) => void;
  streak: number;
}

export function Flashcard({ verb, onNext, onPrev, onKnow, onDontKnow, isLearned, isFavorite, onToggleFavorite, streak }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  // Reset flip state when verb changes
  useEffect(() => {
    setIsFlipped(false);
  }, [verb.id]);

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input (not applicable here, but good practice)
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;

      switch (e.key) {
        case ' ':
        case 'Enter':
          e.preventDefault(); // Prevent scrolling on space
          setIsFlipped(prev => !prev);
          break;
        case 'ArrowRight':
          e.preventDefault();
          onNext();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          onPrev();
          break;
        case '1':
          if (isFlipped) {
            e.preventDefault();
            onDontKnow(verb.id);
          }
          break;
        case '2':
          if (isFlipped) {
            e.preventDefault();
            try {
              const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
              const oscillator = audioCtx.createOscillator();
              const gainNode = audioCtx.createGain();
              oscillator.type = 'sine';
              oscillator.frequency.setValueAtTime(1318.51, audioCtx.currentTime);
              gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
              gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
              oscillator.connect(gainNode);
              gainNode.connect(audioCtx.destination);
              oscillator.start();
              oscillator.stop(audioCtx.currentTime + 0.5);
            } catch (err) {}
            
            onKnow(verb.id);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNext, onPrev, onKnow, onDontKnow, verb.id, isFlipped]);

  const speak = (text: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    window.speechSynthesis.speak(utterance);
  };

  const playPlim = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = 'sine';
      // Frequência alta agradável (aprox. nota E6)
      oscillator.frequency.setValueAtTime(1318.51, audioCtx.currentTime);

      gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.5);
    } catch (e) {
      console.warn('Áudio não suportado no navegador', e);
    }
  };

  const handleKnow = (e: React.MouseEvent) => {
    e.stopPropagation();
    playPlim();
    onKnow(verb.id);
  };

  const handleDontKnow = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDontKnow(verb.id);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-sm sm:max-w-md mx-auto perspective-1000">
      <AnimatePresence mode="wait">
        <motion.div
          key={verb.id}
          className="w-full h-[28rem] sm:h-[30rem] relative transform-style-3d cursor-pointer"
          onClick={() => setIsFlipped(!isFlipped)}
          initial={{ opacity: 0, scale: 0.9, x: 20, rotateZ: -3 }}
          animate={{ opacity: 1, scale: 1, x: 0, rotateZ: 0, rotateY: isFlipped ? 180 : 0 }}
          exit={{ opacity: 0, scale: 0.9, x: -20, rotateZ: 3 }}
          transition={{ 
            opacity: { duration: 0.1 },
            rotateY: { duration: 0.3, type: 'spring', stiffness: 300, damping: 25 },
            default: { type: 'spring', stiffness: 900, damping: 20 } 
          }}
        >
        {/* Front of card */}
        <div className="absolute w-full h-full glassmorphism rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center backface-hidden">
          <div className="absolute top-4 right-4 flex flex-wrap justify-end gap-1.5 sm:gap-2 max-w-[70%]">
            <button 
              onClick={(e) => { e.stopPropagation(); onToggleFavorite(verb.id); }}
              className={`p-1 transition-colors ${isFavorite ? 'text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]' : 'text-slate-500 hover:text-yellow-400'}`}
              title={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
            >
              <Star size={20} fill={isFavorite ? "currentColor" : "none"} />
            </button>
            {streak >= 3 && (
              <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs font-bold rounded-full border border-yellow-500/30 flex items-center gap-1">
                <Trophy size={12} /> Dominado
              </span>
            )}
            {streak > 0 && streak < 3 && (
              <span className="px-2 py-1 bg-orange-500/20 text-orange-400 text-xs font-bold rounded-full border border-orange-500/30 flex items-center gap-1">
                <Flame size={12} /> {streak}x
              </span>
            )}
            {isLearned && streak === 0 && (
              <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full border border-green-500/30 flex items-center gap-1">
                <CheckCircle size={12} /> Aprendido
              </span>
            )}
            <span className="px-3 py-1 bg-primary-500/20 text-primary-300 text-xs font-bold rounded-full border border-primary-500/30">
              {verb.level}
            </span>
            {verb.isSeparable && (
              <span className="px-2 py-1 bg-amber-500/20 text-amber-400 text-xs font-bold rounded-full border border-amber-500/30 flex items-center gap-1">
                <Scissors size={12} /> Trennbar
              </span>
            )}
          </div>
          <button 
            onClick={(e) => speak(verb.infinitive, e)}
            className="absolute top-4 left-4 p-3 sm:p-2 text-slate-400 hover:text-white transition-colors touch-manipulation"
          >
            <Volume2 size={20} />
          </button>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 text-center">
            {verb.isSeparable && verb.prefix ? (
              <>
                <span className="text-amber-400">{verb.prefix}</span>
                <span>{verb.infinitive.substring(verb.prefix.length)}</span>
              </>
            ) : (
              verb.infinitive
            )}
          </h2>
          <p className="text-slate-400 text-sm mt-4 flex items-center gap-1">
            Clique ou aperte <kbd className="px-1.5 py-0.5 text-xs bg-slate-700 rounded-md border border-slate-600">Espaço</kbd> para virar
          </p>
        </div>

        {/* Back of card */}
        <div className="absolute w-full h-full glassmorphism rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-between backface-hidden rotate-y-180 bg-slate-800/80 border-secondary-500/30">
          <div className="flex flex-col items-center w-full">
            <h3 className="text-2xl font-bold text-secondary-400 mb-3">{verb.translation}</h3>
            
            <div className="w-full space-y-3 text-center text-sm mb-4">
              <div className="grid grid-cols-2 gap-2 text-slate-300 bg-slate-900/50 p-3 rounded-lg">
                <span className="text-right text-slate-400">Präteritum:</span>
                <span className="text-left font-medium">{verb.praeteritum}</span>
                
                <span className="text-right text-slate-400">Partizip II:</span>
                <span className="text-left font-medium">
                  {verb.auxiliary} {verb.partizipII}
                </span>
              </div>
            </div>
            
            <div className="w-full text-center mb-4">
              <p className="text-xs text-slate-400 mb-1">Exemplo</p>
              <p className="text-slate-200 italic">"{verb.example}"</p>
            </div>
            
            {verb.isSeparable && verb.separableExample && (
              <div className="w-full text-center mb-4 bg-amber-500/10 p-3 rounded-xl border border-amber-500/20">
                <p className="text-xs text-amber-400/80 mb-1 font-semibold flex items-center justify-center gap-1">
                  <Scissors size={12}/> Uso separado
                </p>
                <p className="text-amber-300 font-medium text-[15px]">"{verb.separableExample}"</p>
                <p className="text-[10px] text-amber-500/80 mt-1 uppercase tracking-wide">
                  O prefixo <strong className="text-amber-400">'{verb.prefix}'</strong> vai ao final
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row justify-between w-full gap-2 sm:gap-4 mt-auto">
            <button
              onClick={handleDontKnow}
              className="flex-1 flex flex-col items-center justify-center py-2 px-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 font-medium transition-all group touch-manipulation w-full sm:w-auto"
            >
              <div className="flex items-center gap-2"><XCircle size={18} /> Ainda não sei</div>
              <span className="text-[10px] opacity-60 mt-1 hidden sm:block"><kbd className="px-1 bg-red-500/20 rounded">1</kbd></span>
            </button>
            <button
              onClick={handleKnow}
              className="flex-1 flex flex-col items-center justify-center py-2 px-3 rounded-xl bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 text-green-400 font-medium transition-all group touch-manipulation w-full sm:w-auto"
            >
              <div className="flex items-center gap-2"><CheckCircle size={18} /> Já sei</div>
              <span className="text-[10px] opacity-60 mt-1 hidden sm:block"><kbd className="px-1 bg-green-500/20 rounded">2</kbd></span>
            </button>
          </div>
        </div>
      </motion.div>
      </AnimatePresence>

      <div className="flex justify-between w-full mt-8 gap-4">
        <button
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="flex-1 py-3 px-4 flex flex-col items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-all"
        >
          <span>Anterior</span>
          <span className="text-[10px] text-slate-500 mt-0.5"><kbd className="px-1 bg-white/10 rounded">←</kbd></span>
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          className="flex-1 py-3 px-4 flex flex-col items-center justify-center rounded-xl bg-primary-600 hover:bg-primary-500 shadow-[0_0_15px_rgba(37,99,235,0.5)] text-white font-medium transition-all"
        >
          <span>Próximo</span>
          <span className="text-[10px] text-primary-200/60 mt-0.5"><kbd className="px-1 bg-primary-700/50 rounded">→</kbd></span>
        </button>
      </div>
    </div>
  );
}
