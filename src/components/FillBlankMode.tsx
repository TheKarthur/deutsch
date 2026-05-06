import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Verb } from '../data/verbs';
import { Volume2, Send, Eye } from 'lucide-react';
import { normalizeString, levenshteinDistance } from '../utils/stringUtils';

interface FillBlankModeProps {
  verb: Verb;
  onCorrect: () => void;
  onIncorrect: () => void;
}

export function FillBlankMode({ verb, onCorrect, onIncorrect }: FillBlankModeProps) {
  const [inputs, setInputs] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<('none' | 'correct' | 'almost' | 'incorrect')[]>([]);
  const [isAnswering, setIsAnswering] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(0);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Parse example string like "Ich [rufe] dich morgen [an]."
  const { parts, targets, phraseString } = useMemo(() => {
    // Prefer separableExample if it exists and is separable
    let rawExample = verb.isSeparable && verb.separableExample ? verb.separableExample : verb.example;
    
    // Fallback if no brackets are found: just guess the infinitive
    if (!rawExample.includes('[')) {
       rawExample = rawExample.replace(new RegExp(`\\b${verb.infinitive}\\b`, 'gi'), `[${verb.infinitive}]`);
    }

    const regex = /\[(.*?)\]/g;
    const t = [];
    let match;
    while ((match = regex.exec(rawExample)) !== null) {
      t.push(match[1]);
    }
    
    const p = rawExample.split(/\[.*?\]/);
    
    // Just for TTS
    const pStr = rawExample.replace(/\[|\]/g, '');

    return { parts: p, targets: t, phraseString: pStr };
  }, [verb]);

  useEffect(() => {
    setInputs(new Array(targets.length).fill(''));
    setFeedback(new Array(targets.length).fill('none'));
    setIsAnswering(false);
    setShowTranslation(false);
    setFocusedIndex(0);
    setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 100);
  }, [verb.id, targets.length]);

  const handleSpecialChar = (char: string) => {
    const inputRef = inputRefs.current[focusedIndex];
    if (!inputRef) return;
    
    const start = inputRef.selectionStart || 0;
    const end = inputRef.selectionEnd || 0;
    const val = inputs[focusedIndex];
    const newVal = val.slice(0, start) + char + val.slice(end);
    
    const newInputs = [...inputs];
    newInputs[focusedIndex] = newVal;
    setInputs(newInputs);
    
    setTimeout(() => {
      inputRef.focus();
      inputRef.setSelectionRange(start + 1, start + 1);
    }, 0);
  };

  const playSuccess = () => {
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
  };

  const playAudio = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(phraseString);
      utterance.lang = 'de-DE';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isAnswering || inputs.some(i => !i.trim())) return;

    setIsAnswering(true);
    let allCorrect = true;
    const newFeedback = [...feedback];

    for (let i = 0; i < targets.length; i++) {
      const normalizedInput = normalizeString(inputs[i]);
      const normalizedTarget = normalizeString(targets[i]);
      
      const distance = levenshteinDistance(normalizedInput, normalizedTarget);
      
      if (distance === 0 || normalizedInput === normalizedTarget) {
        newFeedback[i] = 'correct';
      } else if (normalizedTarget.length > 3 && distance <= 2) {
        newFeedback[i] = 'almost';
        allCorrect = false;
      } else {
        newFeedback[i] = 'incorrect';
        allCorrect = false;
      }
    }

    setFeedback(newFeedback);

    if (allCorrect) {
      playSuccess();
    }

    setTimeout(() => {
      if (allCorrect) {
        onCorrect();
      } else {
        setTimeout(() => {
          onIncorrect();
        }, 2000); // 2s pause to see mistakes
      }
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-lg mx-auto"
    >
      <div className="glassmorphism rounded-2xl p-6 sm:p-8 relative">
        <div className="absolute top-4 right-4 flex gap-2">
          <button 
            onClick={playAudio}
            className="p-2 rounded-full hover:bg-white/10 text-slate-300 transition-colors touch-manipulation"
            title="Ouvir pronúncia da frase inteira"
          >
            <Volume2 size={20} />
          </button>
          <span className="px-2 py-1 bg-white/10 text-white text-[10px] font-bold rounded-md flex items-center">
            {verb.level}
          </span>
        </div>

        <div className="text-center mb-8 mt-2">
          <div className="text-xl sm:text-2xl font-medium text-white leading-relaxed tracking-wide flex flex-wrap justify-center items-end gap-x-1 gap-y-2">
            {parts.map((part, i) => (
              <span key={i} className="flex items-end">
                <span>{part}</span>
                {i < targets.length && (
                  <span className={`inline-block border-b-2 mx-1 pb-1 px-2 font-bold min-w-[3rem] text-center transition-colors ${
                    feedback[i] === 'correct' ? 'border-green-400 text-green-400' :
                    feedback[i] === 'almost' ? 'border-amber-400 text-amber-400' :
                    feedback[i] === 'incorrect' ? 'border-red-400 text-red-400' :
                    'border-teal-500/50 text-teal-300'
                  }`}>
                    {(isAnswering && feedback[i] !== 'correct') ? targets[i] : (inputs[i] || ' ')}
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-3">
            {targets.map((target, i) => (
              <div key={i} className="flex flex-col">
                <input
                  ref={el => { inputRefs.current[i] = el; }}
                  type="text"
                  value={inputs[i]}
                  onChange={(e) => {
                    const newInputs = [...inputs];
                    newInputs[i] = e.target.value;
                    setInputs(newInputs);
                  }}
                  onFocus={() => setFocusedIndex(i)}
                  disabled={isAnswering}
                  placeholder={`Palavra ${i + 1}`}
                  className={`w-full bg-slate-900/50 border rounded-xl px-4 py-3 sm:py-4 text-lg text-center outline-none transition-colors touch-manipulation ${
                    feedback[i] === 'correct' ? 'border-green-500/50 text-green-300 bg-green-500/10' :
                    feedback[i] === 'almost' ? 'border-amber-500/50 text-amber-300 bg-amber-500/10' :
                    feedback[i] === 'incorrect' ? 'border-red-500/50 text-red-300 bg-red-500/10' :
                    focusedIndex === i ? 'border-teal-500 text-white shadow-[0_0_15px_rgba(20,184,166,0.3)]' :
                    'border-white/10 text-white/80'
                  }`}
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck="false"
                />
                
                <AnimatePresence>
                  {feedback[i] === 'almost' && (
                    <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-amber-400 text-sm mt-1 text-center">
                      Quase! A forma correta é: <strong>{target}</strong>
                    </motion.div>
                  )}
                  {feedback[i] === 'incorrect' && (
                    <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-sm mt-1 text-center">
                      Resposta: <strong>{target}</strong>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-2 mb-2">
            {['ä', 'ö', 'ü', 'ß'].map((char) => (
              <button
                key={char}
                type="button"
                onClick={() => handleSpecialChar(char)}
                disabled={isAnswering}
                className="w-10 h-10 sm:w-12 sm:h-12 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white font-medium text-lg sm:text-xl transition-colors disabled:opacity-50 touch-manipulation"
              >
                {char}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={isAnswering || inputs.some(i => !i.trim())}
            className="w-full py-3 sm:py-4 bg-teal-600 hover:bg-teal-500 disabled:bg-teal-600/50 text-white font-bold rounded-xl transition-all shadow-lg disabled:shadow-none flex items-center justify-center gap-2 text-base sm:text-lg touch-manipulation"
          >
            <Send size={20} />
            Verificar (Enter)
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
            onClick={() => setShowTranslation(!showTranslation)}
            className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors flex items-center justify-center gap-2 mx-auto touch-manipulation px-4 py-2"
          >
            <Eye size={14} />
            {showTranslation ? 'Ocultar dica' : 'Mostrar tradução'}
          </button>
          
          <AnimatePresence>
            {showTranslation && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <p className="mt-2 text-slate-300 italic text-sm">{verb.translation}</p>
                <p className="mt-1 text-teal-400/80 text-xs font-medium">Verbo Base: {verb.infinitive}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
