import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Verb } from '../data/verbs';
import { Volume2, Send } from 'lucide-react';
import { normalizeString, levenshteinDistance } from '../utils/stringUtils';

interface WritingModeProps {
  verb: Verb;
  onCorrect: () => void;
  onIncorrect: () => void;
}

export function WritingMode({ verb, onCorrect, onIncorrect }: WritingModeProps) {
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'almost' | 'incorrect'>('none');
  const [isAnswering, setIsAnswering] = useState(false);
  const [step, setStep] = useState<'translation' | 'bonus'>('translation');
  const [bonusInput, setBonusInput] = useState('');
  const [bonusFeedback, setBonusFeedback] = useState<'none' | 'correct' | 'incorrect'>('none');
  const inputRef = useRef<HTMLInputElement>(null);
  const bonusInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setInput('');
    setFeedback('none');
    setIsAnswering(false);
    setStep('translation');
    setBonusInput('');
    setBonusFeedback('none');
    // focus input
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  }, [verb.id]);

  const handleSpecialChar = (char: string) => {
    const currentRef = step === 'translation' ? inputRef : bonusInputRef;
    if (!currentRef.current) return;
    const start = currentRef.current.selectionStart || 0;
    const end = currentRef.current.selectionEnd || 0;
    const val = step === 'translation' ? input : bonusInput;
    const newVal = val.slice(0, start) + char + val.slice(end);
    
    if (step === 'translation') setInput(newVal);
    else setBonusInput(newVal);
    
    // Restore focus and cursor position after state updates
    setTimeout(() => {
      currentRef.current?.focus();
      currentRef.current?.setSelectionRange(start + 1, start + 1);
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

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isAnswering || !input.trim()) return;

    setIsAnswering(true);
    const normalizedInput = normalizeString(input);
    
    // Divide a tradução por separadores comuns (vírgula, barra, ponto-e-vírgula)
    const possibleTranslations = verb.translation
      .split(/[,/;]+/)
      .map(t => normalizeString(t))
      .filter(t => t.length > 0);

    let newFeedback: 'correct' | 'almost' | 'incorrect' = 'incorrect';

    for (const target of possibleTranslations) {
      const distance = levenshteinDistance(normalizedInput, target);
      if (distance === 0 || normalizedInput === target) {
        newFeedback = 'correct';
        break;
      } else if (target.length > 4 && distance <= 2) {
        newFeedback = 'almost';
      }
    }

    setFeedback(newFeedback);

    if (newFeedback === 'correct') {
      playSuccess();
    }

    setTimeout(() => {
      if (newFeedback === 'correct') {
        if (verb.isSeparable && verb.separableExample && verb.prefix) {
          setStep('bonus');
          setIsAnswering(false);
          setTimeout(() => bonusInputRef.current?.focus(), 100);
        } else {
          onCorrect();
        }
      } else if (newFeedback === 'incorrect') {
        onIncorrect();
      } else {
        setIsAnswering(false);
      }
    }, 1500);
  };

  const handleBonusSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isAnswering || !bonusInput.trim()) return;

    setIsAnswering(true);
    const normalizedInput = normalizeString(bonusInput);
    const normalizedPrefix = normalizeString(verb.prefix || '');

    const isCorrect = normalizedInput === normalizedPrefix;
    setBonusFeedback(isCorrect ? 'correct' : 'incorrect');

    if (isCorrect) playSuccess();

    setTimeout(() => {
      onCorrect();
    }, 1500);
  };

  const speak = (e: React.MouseEvent) => {
    e.stopPropagation();
    const utterance = new SpeechSynthesisUtterance(verb.infinitive);
    utterance.lang = 'de-DE';
    window.speechSynthesis.speak(utterance);
  };

  let inputBorderColor = "border-white/10 focus:border-primary-500";
  let feedbackMessage = null;

  if (feedback === 'correct') {
    inputBorderColor = "border-green-500 bg-green-500/10 text-green-300";
    feedbackMessage = <p className="text-green-400 text-sm mt-2 font-medium">Correto!</p>;
  } else if (feedback === 'incorrect') {
    inputBorderColor = "border-red-500 bg-red-500/10 text-red-300";
    feedbackMessage = <p className="text-red-400 text-sm mt-2 font-medium">A resposta era: {verb.translation}</p>;
  } else if (feedback === 'almost') {
    inputBorderColor = "border-yellow-500 bg-yellow-500/10 text-yellow-300";
    feedbackMessage = <p className="text-yellow-400 text-sm mt-2 font-medium">Quase! A resposta era: {verb.translation}</p>;
  }

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={verb.id}
          className="w-full glassmorphism rounded-2xl p-8 flex flex-col items-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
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

          <h2 className="text-4xl font-bold text-white mb-2 text-center">{verb.infinitive}</h2>
          
          {step === 'translation' ? (
            <>
              <p className="text-slate-400 text-sm mb-8 text-center">Digite a tradução para português</p>

              <form onSubmit={handleSubmit} className="w-full mb-6">
            <div className="relative">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isAnswering && feedback !== 'almost'}
                placeholder="Tradução..."
                className={`w-full bg-slate-900/50 border ${inputBorderColor} rounded-xl px-4 py-3 text-base text-white placeholder-slate-500 outline-none transition-colors`}
                autoComplete="off"
                autoCorrect="off"
                spellCheck="false"
              />
              <button
                type="submit"
                disabled={isAnswering && feedback !== 'almost'}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-3 sm:p-2 text-slate-400 hover:text-primary-400 transition-colors touch-manipulation"
              >
                <Send size={18} />
              </button>
            </div>
            {feedbackMessage}
          </form>
          </>
          ) : (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full flex flex-col items-center"
            >
              <span className="px-3 py-1 bg-amber-500/20 text-amber-400 text-xs font-bold rounded-full border border-amber-500/30 mb-4 mt-2">
                Bônus: Trennbar
              </span>
              <p className="text-slate-400 text-sm mb-6 text-center">Escreva o prefixo separado no final da frase</p>

              <div className="w-full text-center text-lg text-slate-200 mb-6 bg-slate-900/40 p-4 rounded-xl border border-white/5">
                {(() => {
                  if (!verb.separableExample || !verb.prefix) return null;
                  const regex = new RegExp(`\\b${verb.prefix}([.!?]*)$`, 'i');
                  const match = verb.separableExample.match(regex);
                  if (match) {
                    return (
                      <>
                        {verb.separableExample.slice(0, match.index)}
                        <span className="inline-block border-b-2 border-amber-400 w-12 mx-1"></span>
                        {match[1]}
                      </>
                    );
                  }
                  return verb.separableExample;
                })()}
              </div>

              <form onSubmit={handleBonusSubmit} className="w-full mb-6">
                <div className="relative max-wxs mx-auto">
                  <input
                    ref={bonusInputRef}
                    type="text"
                    value={bonusInput}
                    onChange={(e) => setBonusInput(e.target.value)}
                    disabled={isAnswering}
                    placeholder="Prefixo..."
                    className={`w-full bg-slate-900/50 border ${
                      bonusFeedback === 'correct' ? 'border-green-500 bg-green-500/10 text-green-300' :
                      bonusFeedback === 'incorrect' ? 'border-red-500 bg-red-500/10 text-red-300' :
                      'border-amber-500/30 focus:border-amber-500 text-white'
                    } rounded-xl px-4 py-3 text-base placeholder-slate-500 outline-none transition-colors text-center`}
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck="false"
                  />
                  <button
                    type="submit"
                    disabled={isAnswering}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-3 sm:p-2 text-slate-400 hover:text-amber-400 transition-colors touch-manipulation"
                  >
                    <Send size={18} />
                  </button>
                </div>
                {bonusFeedback === 'correct' && <p className="text-green-400 text-sm mt-2 font-medium text-center">Correto!</p>}
                {bonusFeedback === 'incorrect' && <p className="text-red-400 text-sm mt-2 font-medium text-center">A resposta era: {verb.prefix}</p>}
              </form>
            </motion.div>
          )}

          <div className="flex flex-wrap gap-2 justify-center w-full">
            {['ä', 'ö', 'ü', 'ß'].map((char) => (
              <button
                key={char}
                type="button"
                onClick={() => handleSpecialChar(char)}
                disabled={isAnswering && feedback !== 'almost'}
                className="w-11 h-11 sm:w-10 sm:h-10 min-w-[44px] min-h-[44px] rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white transition-colors font-medium flex items-center justify-center touch-manipulation"
              >
                {char}
              </button>
            ))}
          </div>

        </motion.div>
      </AnimatePresence>
    </div>
  );
}
