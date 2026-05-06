import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Verb, ConjugationSet } from '../data/verbs';
import { Check, X, Eye } from 'lucide-react';
import { normalizeString } from '../utils/stringUtils';

interface ConjugationModeProps {
  verb: Verb;
  onCorrect: () => void;
  onIncorrect: () => void;
}

type Pronoun = keyof ConjugationSet;
const PRONOUNS: Pronoun[] = ['ich', 'du', 'er', 'wir', 'ihr', 'sie'];

export function ConjugationMode({ verb, onCorrect, onIncorrect }: ConjugationModeProps) {
  const [tense, setTense] = useState<'praesens' | 'praeteritumConjugation'>('praesens');
  const [inputs, setInputs] = useState<Record<Pronoun, string>>({
    ich: '', du: '', er: '', wir: '', ihr: '', sie: ''
  });
  const [feedback, setFeedback] = useState<Record<Pronoun, boolean> | null>(null);
  const [isAnswering, setIsAnswering] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);

  // Focus management
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setInputs({ ich: '', du: '', er: '', wir: '', ihr: '', sie: '' });
    setFeedback(null);
    setIsAnswering(false);
    setShowAnswers(false);
    setTimeout(() => {
      firstInputRef.current?.focus();
    }, 100);
  }, [verb.id, tense]);

  const currentConjugation = verb[tense];

  const handleInputChange = (p: Pronoun, val: string) => {
    if (isAnswering || showAnswers) return;
    setInputs(prev => ({ ...prev, [p]: val }));
    // Clear feedback if typing again
    if (feedback) setFeedback(null);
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

  const handleVerify = () => {
    if (isAnswering || showAnswers || !currentConjugation) return;
    
    setIsAnswering(true);
    let correctCount = 0;
    const newFeedback = {} as Record<Pronoun, boolean>;

    PRONOUNS.forEach(p => {
      const isCorrect = normalizeString(inputs[p]) === normalizeString(currentConjugation[p]);
      newFeedback[p] = isCorrect;
      if (isCorrect) correctCount++;
    });

    setFeedback(newFeedback);

    const passed = correctCount >= 4;
    if (passed) {
      playSuccess();
    }

    setTimeout(() => {
      if (passed) {
        onCorrect();
      } else {
        setShowAnswers(true);
        setTimeout(() => {
          onIncorrect();
        }, 3000); // 3 seconds to review errors before moving on
      }
    }, 1500);
  };

  const handleShowAnswers = () => {
    setShowAnswers(true);
    setFeedback(null);
    setTimeout(() => {
      onIncorrect(); // If they peek, it counts as incorrect
    }, 3000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleVerify();
    }
  };

  if (!currentConjugation) {
    return (
      <div className="w-full max-w-lg mx-auto glassmorphism rounded-2xl p-8 flex flex-col items-center justify-center text-center">
        <h2 className="text-3xl font-bold text-white mb-4">{verb.infinitive}</h2>
        <p className="text-slate-400">Conjugações não disponíveis para este verbo neste tempo verbal.</p>
        <button 
          onClick={onIncorrect}
          className="mt-6 px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors"
        >
          Pular
        </button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-lg mx-auto flex flex-col items-center"
    >
      <div className="w-full glassmorphism rounded-2xl p-6 sm:p-8 relative">
        <div className="absolute top-4 right-4 flex gap-2">
          <span className="px-2 py-1 bg-white/10 text-white text-[10px] font-bold rounded-md">
            {verb.level}
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2 text-center">{verb.infinitive}</h2>
        <p className="text-slate-400 text-sm text-center mb-6">{verb.translation}</p>

        {/* Tense Toggle */}
        <div className="flex justify-center mb-6">
          <div className="bg-slate-900/50 p-1 rounded-lg flex gap-1 border border-white/10">
            <button
              onClick={() => setTense('praesens')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${tense === 'praesens' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Präsens
            </button>
            <button
              onClick={() => setTense('praeteritumConjugation')}
              disabled={!verb.praeteritumConjugation}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${tense === 'praeteritumConjugation' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'} disabled:opacity-30 disabled:cursor-not-allowed`}
              title={!verb.praeteritumConjugation ? "Indisponível para este verbo" : ""}
            >
              Präteritum
            </button>
          </div>
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mb-8" onKeyDown={handleKeyDown}>
          {PRONOUNS.map((p, idx) => {
            const isCorrect = feedback?.[p];
            const isWrong = feedback && feedback[p] === false;
            
            return (
              <div key={p} className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 sm:w-12 text-right font-medium text-slate-300 text-sm sm:text-base">
                    {p === 'er' ? 'er/sie/es' : p === 'sie' ? 'sie/Sie' : p}
                  </div>
                  <div className="relative flex-1">
                    <input
                      ref={idx === 0 ? firstInputRef : null}
                      type="text"
                      value={showAnswers ? currentConjugation[p] : inputs[p]}
                      onChange={(e) => handleInputChange(p, e.target.value)}
                      disabled={isAnswering || showAnswers}
                      className={`w-full bg-slate-900/50 border rounded-lg px-3 py-2 text-base outline-none transition-colors touch-manipulation ${
                        showAnswers ? 'border-white/20 text-white bg-white/5' :
                        isCorrect ? 'border-green-500/50 text-green-300 bg-green-500/10' :
                        isWrong ? 'border-red-500/50 text-red-300 bg-red-500/10' :
                        'border-white/10 text-white focus:border-blue-500'
                      }`}
                      autoComplete="off"
                      autoCorrect="off"
                      spellCheck="false"
                    />
                    {isCorrect && <Check className="absolute right-2 top-1/2 -translate-y-1/2 text-green-400" size={16} />}
                    {isWrong && <X className="absolute right-2 top-1/2 -translate-y-1/2 text-red-400" size={16} />}
                  </div>
                </div>
                {/* Correção logo abaixo se errou */}
                <AnimatePresence>
                  {isWrong && !showAnswers && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="text-xs text-red-400 text-right pr-2 font-medium"
                    >
                      {currentConjugation[p]}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleVerify}
            disabled={isAnswering || showAnswers}
            className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-colors disabled:opacity-50 touch-manipulation flex justify-center items-center gap-2"
          >
            <Check size={18} /> Verificar (Enter)
          </button>
          {!showAnswers && !feedback && (
            <button
              onClick={handleShowAnswers}
              disabled={isAnswering}
              className="py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 font-medium rounded-xl transition-colors touch-manipulation flex justify-center items-center gap-2"
              title="Mostrar respostas (marcará como incorreto)"
            >
              <Eye size={18} />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
