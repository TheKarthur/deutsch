import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Verb } from '../data/verbs';
import { Volume2 } from 'lucide-react';

interface QuizModeProps {
  verb: Verb;
  levelVerbs: Verb[];
  onCorrect: () => void;
  onIncorrect: () => void;
}

export function QuizMode({ verb, levelVerbs, onCorrect, onIncorrect }: QuizModeProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswering, setIsAnswering] = useState(false);
  const [showBonus, setShowBonus] = useState(false);
  const [bonusSelected, setBonusSelected] = useState<number | null>(null);
  const [isAnsweringBonus, setIsAnsweringBonus] = useState(false);

  // Generate options when verb changes
  const options = useMemo(() => {
    const wrongVerbs = levelVerbs.filter(v => v.id !== verb.id);
    const shuffledWrong = [...wrongVerbs].sort(() => 0.5 - Math.random()).slice(0, 3);
    const allOptions = [...shuffledWrong, verb].sort(() => 0.5 - Math.random());
    return allOptions;
  }, [verb.id, levelVerbs]);

  const bonusOptions = useMemo(() => {
    if (!verb.isSeparable || !verb.separatedForm || !verb.prefix) return [];
    
    const correct = verb.separatedForm; // e.g. "ruft ... an"
    // Extract base, assuming "ruft ... an"
    const parts = correct.split(' ... ');
    const baseForm = parts[0] || verb.infinitive;

    const w1 = verb.infinitive; // anrufen
    const w2 = `${verb.prefix}${baseForm}`; // anruft
    
    const prefixes = ['an', 'auf', 'aus', 'ab', 'ein', 'mit', 'vor', 'zu', 'nach', 'um'];
    const otherPrefixes = prefixes.filter(p => p !== verb.prefix);
    const randomPrefix = otherPrefixes[Math.floor(Math.random() * otherPrefixes.length)];
    const w3 = `${baseForm} ... ${randomPrefix}`; // ruft ... aus
    
    return [correct, w1, w2, w3].sort(() => 0.5 - Math.random());
  }, [verb]);

  useEffect(() => {
    setSelectedOption(null);
    setIsAnswering(false);
    setShowBonus(false);
    setBonusSelected(null);
    setIsAnsweringBonus(false);
  }, [verb.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;

      const num = parseInt(e.key);
      if (num >= 1 && num <= 4) {
        if (!showBonus && !isAnswering) {
          handleSelect(num - 1);
        } else if (showBonus && !isAnsweringBonus) {
          handleBonusSelect(num - 1);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [verb.id, options, isAnswering, showBonus, isAnsweringBonus, bonusOptions]);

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

  const handleSelect = (index: number) => {
    if (isAnswering) return;
    
    setSelectedOption(index);
    setIsAnswering(true);
    
    const isCorrect = options[index].id === verb.id;
    
    if (isCorrect) playSuccess();

    setTimeout(() => {
      if (isCorrect) {
        if (verb.isSeparable) {
          setShowBonus(true);
        } else {
          onCorrect();
        }
      } else {
        onIncorrect();
      }
    }, 1200);
  };

  const handleBonusSelect = (index: number) => {
    if (isAnsweringBonus) return;

    setBonusSelected(index);
    setIsAnsweringBonus(true);

    const isCorrect = bonusOptions[index] === verb.separatedForm;

    if (isCorrect) playSuccess();

    setTimeout(() => {
      onCorrect();
    }, 1200);
  };

  const speak = (e: React.MouseEvent) => {
    e.stopPropagation();
    const utterance = new SpeechSynthesisUtterance(verb.infinitive);
    utterance.lang = 'de-DE';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={verb.id}
          className="w-full glassmorphism rounded-2xl p-8 flex flex-col items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          <div className="w-full flex justify-between items-start mb-6">
            <button 
              onClick={speak}
              className="p-2 text-slate-400 hover:text-white transition-colors"
            >
              <Volume2 size={20} />
            </button>
            <span className="px-3 py-1 bg-primary-500/20 text-primary-300 text-xs font-bold rounded-full border border-primary-500/30">
              {verb.level}
            </span>
          </div>

          {!showBonus ? (
            <>
              <h2 className="text-4xl font-bold text-white mb-8 text-center">{verb.infinitive}</h2>
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-2 sm:gap-3">
                {options.map((opt, index) => {
                  const isSelected = selectedOption === index;
                  const isActuallyCorrect = opt.id === verb.id;
                  
                  let btnClass = "bg-white/5 border-white/10 text-slate-200 hover:bg-white/10";
                  if (isAnswering) {
                    if (isActuallyCorrect) {
                      btnClass = "bg-green-500/20 border-green-500/50 text-green-300";
                    } else if (isSelected && !isActuallyCorrect) {
                      btnClass = "bg-red-500/20 border-red-500/50 text-red-300";
                    } else {
                      btnClass = "bg-white/5 border-white/10 text-slate-500 opacity-50";
                    }
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => handleSelect(index)}
                      disabled={isAnswering}
                      className={`w-full h-full text-left px-4 py-3 sm:py-4 min-h-[52px] rounded-xl border transition-all flex items-center gap-3 touch-manipulation ${btnClass}`}
                    >
                      <span className="flex-shrink-0 w-6 h-6 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-xs text-slate-400">
                        {index + 1}
                      </span>
                      <span className="font-medium text-sm sm:text-base leading-tight">{opt.translation}</span>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full flex flex-col items-center"
            >
              <span className="px-3 py-1 bg-amber-500/20 text-amber-400 text-xs font-bold rounded-full border border-amber-500/30 mb-4">
                Bônus: Trennbar
              </span>
              <h3 className="text-xl font-medium text-slate-200 mb-6 text-center">
                Como este verbo aparece em uma frase no Präsens?
              </h3>
              
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-2 sm:gap-3">
                {bonusOptions.map((opt, index) => {
                  const isSelected = bonusSelected === index;
                  const isActuallyCorrect = opt === verb.separatedForm;
                  
                  let btnClass = "bg-amber-500/5 border-amber-500/10 text-slate-200 hover:bg-amber-500/20";
                  if (isAnsweringBonus) {
                    if (isActuallyCorrect) {
                      btnClass = "bg-green-500/20 border-green-500/50 text-green-300";
                    } else if (isSelected && !isActuallyCorrect) {
                      btnClass = "bg-red-500/20 border-red-500/50 text-red-300";
                    } else {
                      btnClass = "bg-white/5 border-white/10 text-slate-500 opacity-50";
                    }
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => handleBonusSelect(index)}
                      disabled={isAnsweringBonus}
                      className={`w-full h-full text-left px-4 py-3 sm:py-4 min-h-[52px] rounded-xl border transition-all flex items-center gap-3 touch-manipulation ${btnClass}`}
                    >
                      <span className="flex-shrink-0 w-6 h-6 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-xs text-slate-400">
                        {index + 1}
                      </span>
                      <span className="font-medium text-sm sm:text-base leading-tight">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
