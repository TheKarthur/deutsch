import { useState, useMemo } from 'react';
import { BookOpen, Filter, FilterX, Shuffle } from 'lucide-react';
import { verbs, type VerbLevel } from './data/verbs';
import { LevelSelector } from './components/LevelSelector';
import { ProgressBar } from './components/ProgressBar';
import { Flashcard } from './components/Flashcard';
import { useLearnedVerbs } from './hooks/useLearnedVerbs';

const LEVELS: VerbLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function App() {
  const [selectedLevel, setSelectedLevel] = useState<VerbLevel | 'All'>('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showOnlyUnlearned, setShowOnlyUnlearned] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  
  const { isLearned, markAsLearned, markAsUnlearned, learnedVerbs } = useLearnedVerbs();

  const levelVerbs = useMemo(() => {
    return selectedLevel === 'All' 
      ? verbs 
      : verbs.filter(v => v.level === selectedLevel);
  }, [selectedLevel]);

  const filteredVerbs = useMemo(() => {
    let result = showOnlyUnlearned 
      ? levelVerbs.filter(v => !isLearned(v.id)) 
      : levelVerbs;
      
    if (shuffleSeed > 0) {
      const shuffled = [...result];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    }
    
    return result;
  }, [levelVerbs, showOnlyUnlearned, learnedVerbs, shuffleSeed]);

  // Adjust index when filtered array changes length
  const safeCurrentIndex = currentIndex >= filteredVerbs.length && filteredVerbs.length > 0 
    ? filteredVerbs.length - 1 
    : currentIndex;

  const handleLevelChange = (level: VerbLevel | 'All') => {
    setSelectedLevel(level);
    setCurrentIndex(0);
    setShuffleSeed(0); // Reset shuffle on level change
  };

  const handleShuffle = () => {
    setShuffleSeed(prev => prev + 1);
    setCurrentIndex(0);
  };

  const handleNext = () => {
    if (filteredVerbs.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % filteredVerbs.length);
    }
  };

  const handlePrev = () => {
    if (filteredVerbs.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + filteredVerbs.length) % filteredVerbs.length);
    }
  };

  const handleKnow = (verbId: string) => {
    markAsLearned(verbId);
    handleNext();
  };

  const handleDontKnow = (verbId: string) => {
    markAsUnlearned(verbId);
    handleNext();
  };

  const learnedInLevelCount = levelVerbs.filter(v => isLearned(v.id)).length;

  return (
    <div className="relative min-h-screen py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary-600/20 blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        <header className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 glassmorphism rounded-2xl mb-4 text-primary-400">
            <BookOpen size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-400 tracking-tight mb-4">
            Deutsch Verben
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Domine os verbos em alemão. Escolha seu nível e pratique com flashcards interativos.
          </p>
        </header>

        <main>
          <LevelSelector 
            levels={LEVELS} 
            selectedLevel={selectedLevel} 
            onSelectLevel={handleLevelChange} 
          />

          <div className="flex flex-col sm:flex-row justify-between items-center w-full max-w-md mx-auto mb-6 gap-4">
            <div className="text-sm text-slate-400">
              Cartão <span className="font-bold text-white">{safeCurrentIndex + 1}</span> de {filteredVerbs.length}
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={handleShuffle}
                title="Embaralhar cartas"
                className="flex items-center justify-center p-2 rounded-lg text-slate-400 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Shuffle size={16} />
              </button>
              
              <button
                onClick={() => setShowOnlyUnlearned(!showOnlyUnlearned)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  showOnlyUnlearned 
                    ? 'bg-secondary-500/20 text-secondary-300 border border-secondary-500/30' 
                    : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10 hover:text-white'
                }`}
              >
                {showOnlyUnlearned ? <Filter size={16} /> : <FilterX size={16} />}
                {showOnlyUnlearned ? 'Mostrar todos' : 'Ocultar aprendidos'}
              </button>
            </div>
          </div>

          {filteredVerbs.length > 0 ? (
            <div className="animate-fade-in-up">
              <ProgressBar 
                current={learnedInLevelCount} 
                total={levelVerbs.length} 
              />
              
              <Flashcard 
                verb={filteredVerbs[safeCurrentIndex]} 
                onNext={handleNext} 
                onPrev={handlePrev} 
                onKnow={handleKnow}
                onDontKnow={handleDontKnow}
                isLearned={isLearned(filteredVerbs[safeCurrentIndex].id)}
              />
            </div>
          ) : (
            <div className="text-center py-12 glassmorphism rounded-2xl mt-8">
              <p className="text-slate-300 text-lg mb-2">Parabéns! 🎉</p>
              <p className="text-slate-400">Você já aprendeu todos os verbos deste filtro.</p>
              {showOnlyUnlearned && (
                <button
                  onClick={() => setShowOnlyUnlearned(false)}
                  className="mt-4 px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg transition-colors"
                >
                  Ver todos os verbos
                </button>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
