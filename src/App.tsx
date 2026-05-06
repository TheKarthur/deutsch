import { useState, useMemo } from "react";
import { BookOpen, Filter, FilterX, Shuffle, Target, Download, Table, Edit3, GitBranch, ListMusic } from "lucide-react";
import { verbs, type VerbLevel } from "./data/verbs";
import { LevelSelector } from "./components/LevelSelector";
import { ProgressBar } from "./components/ProgressBar";
import { Flashcard } from "./components/Flashcard";
import { QuizMode } from "./components/QuizMode";
import { WritingMode } from "./components/WritingMode";
import { ConjugationMode } from "./components/ConjugationMode";
import { FillBlankMode } from "./components/FillBlankMode";
import { AuxiliaryMode } from "./components/AuxiliaryMode";
import { StatsModal } from "./components/StatsModal";
import { LearnedTab } from "./components/LearnedTab";
import { ListsTab } from "./components/ListsTab";

import { useLearnedVerbs } from "./hooks/useLearnedVerbs";
import { useStreaks } from "./hooks/useStreaks";
import { useFavorites } from "./hooks/useFavorites";
import { useSessionStats } from "./hooks/useSessionStats";
import { useLearnedCounts } from "./hooks/useLearnedCounts";
import { usePrefixFilter } from "./hooks/usePrefixFilter";
import { useCustomLists } from "./hooks/useCustomLists";
import { exportToAnki } from "./utils/ankiExport";

const LEVELS: VerbLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

function App() {
  const [selectedLevel, setSelectedLevel] = useState<string>("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showOnlyUnlearned, setShowOnlyUnlearned] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [studyMode, setStudyMode] = useState<'flashcard' | 'quiz' | 'writing' | 'conjugation' | 'fillblank' | 'auxiliary'>('flashcard');
  const [appView, setAppView] = useState<'study' | 'learned' | 'lists'>('study');
  const [isStatsOpen, setIsStatsOpen] = useState(false);

  const { isLearned, markAsLearned, markAsUnlearned, learnedVerbs } = useLearnedVerbs();
  const { incrementStreak, resetStreak, getStreak } = useStreaks();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { recordAnswer, getTodayStats, getDayStreak } = useSessionStats();
  const { learnedCounts, recordKnow } = useLearnedCounts();
  const { selectedPrefixes, togglePrefix } = usePrefixFilter();
  const { customLists, addList, removeList, BUILT_IN_LISTS } = useCustomLists();

  const allLists = [...BUILT_IN_LISTS, ...customLists];

  const prefixCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    verbs.filter(v => v.isSeparable && v.prefix).forEach(v => {
      counts[v.prefix!] = (counts[v.prefix!] || 0) + 1;
    });
    return counts;
  }, []);

  const levelVerbs = useMemo(() => {
    if (selectedLevel === "Favoritos") {
      return verbs.filter((v) => favorites.includes(v.id));
    }
    if (selectedLevel === "Separáveis") {
      let sepVerbs = verbs.filter((v) => v.isSeparable);
      if (selectedPrefixes.length > 0) {
        sepVerbs = sepVerbs.filter(v => selectedPrefixes.includes(v.prefix!));
      }
      return sepVerbs;
    }
    if (selectedLevel.startsWith('list:')) {
      const listId = selectedLevel.replace('list:', '');
      const list = allLists.find(l => l.id === listId);
      if (list) {
        return verbs.filter(v => list.verbIds.includes(v.id));
      }
      return [];
    }
    return selectedLevel === "All"
      ? verbs
      : verbs.filter((v) => v.level === selectedLevel);
  }, [selectedLevel, favorites, selectedPrefixes, allLists]);

  const listName = useMemo(() => {
    if (selectedLevel.startsWith('list:')) {
      const listId = selectedLevel.replace('list:', '');
      return allLists.find(l => l.id === listId)?.name;
    }
    return undefined;
  }, [selectedLevel, allLists]);

  const filteredVerbs = useMemo(() => {
    let result = showOnlyUnlearned
      ? levelVerbs.filter((v) => !isLearned(v.id))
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

  const safeCurrentIndex =
    currentIndex >= filteredVerbs.length && filteredVerbs.length > 0
      ? filteredVerbs.length - 1
      : currentIndex;

  const handleLevelChange = (level: string) => {
    setSelectedLevel(level);
    setCurrentIndex(0);
    setShuffleSeed(0);
  };

  const handleShuffle = () => {
    setShuffleSeed((prev) => prev + 1);
    setCurrentIndex(0);
  };

  const handleNext = () => {
    if (filteredVerbs.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % filteredVerbs.length);
    }
  };

  const handlePrev = () => {
    if (filteredVerbs.length > 0) {
      setCurrentIndex(
        (prev) => (prev - 1 + filteredVerbs.length) % filteredVerbs.length,
      );
    }
  };

  const handleKnow = (verbId: string) => {
    markAsLearned(verbId);
    incrementStreak(verbId);
    recordKnow(verbId);
    
    const verb = verbs.find(v => v.id === verbId);
    if (verb) recordAnswer(verb.level, true);
    
    handleNext();
  };

  const handleDontKnow = (verbId: string) => {
    markAsUnlearned(verbId);
    resetStreak(verbId);
    
    const verb = verbs.find(v => v.id === verbId);
    if (verb) recordAnswer(verb.level, false);
    
    handleNext();
  };

  const handleExportAnki = () => {
    let filename = `deutsch_verben_${selectedLevel.replace('list:', 'list_')}.txt`;
    if (selectedLevel === 'Favoritos') filename = 'deutsch_verben_favoritos.txt';
    exportToAnki(levelVerbs, filename);
  };

  const learnedInLevelCount = levelVerbs.filter((v) => isLearned(v.id)).length;

  const totalSeparables = verbs.filter(v => v.isSeparable).length;
  const learnedSeparablesCount = verbs.filter(v => v.isSeparable && isLearned(v.id)).length;

  return (
    <div className="relative min-h-screen py-6 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary-600/20 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-3xl mx-auto relative z-10">
        <header className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center justify-center p-2 glassmorphism rounded-xl text-primary-400">
                <BookOpen size={28} />
              </div>
              <div className="flex flex-col text-left">
                <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  Deutsch Verben
                </h1>
                <p className="text-slate-500 text-sm hidden sm:block">
                  Domine os verbos em alemão. Escolha seu nível e pratique.
                </p>
              </div>
            </div>
            
            <div className="flex gap-2 self-end sm:self-auto">
              <button 
                onClick={() => setIsStatsOpen(true)}
                className="p-2.5 sm:p-2 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:bg-white/10 hover:text-white transition-colors touch-manipulation"
                title="Estatísticas da Sessão"
              >
                <Target size={20} />
              </button>
              <button 
                onClick={handleExportAnki}
                className="p-2.5 sm:p-2 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:bg-white/10 hover:text-white transition-colors touch-manipulation"
                title={`Exportar ${selectedLevel} para Anki`}
              >
                <Download size={20} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2 mt-6 items-center">
            <button
              onClick={() => { setAppView('study'); setStudyMode('flashcard'); }}
              className={`flex justify-center items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all border min-w-0 touch-manipulation ${
                appView === 'study' && studyMode === 'flashcard' 
                  ? 'bg-primary-600 text-white shadow-sm shadow-primary-500/30 border-primary-500' 
                  : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${appView === 'study' && studyMode === 'flashcard' ? 'bg-white' : 'bg-primary-500'}`}></div>
              <span className="truncate">Flashcards</span>
            </button>
            
            <button
              onClick={() => { setAppView('study'); setStudyMode('quiz'); }}
              className={`flex justify-center items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all border min-w-0 touch-manipulation ${
                appView === 'study' && studyMode === 'quiz' 
                  ? 'bg-cyan-600 text-white shadow-sm shadow-cyan-500/30 border-cyan-500' 
                  : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${appView === 'study' && studyMode === 'quiz' ? 'bg-white' : 'bg-cyan-500'}`}></div>
              <span className="truncate">Quiz</span>
            </button>

            <button
              onClick={() => { setAppView('study'); setStudyMode('writing'); }}
              className={`flex justify-center items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all border min-w-0 touch-manipulation ${
                appView === 'study' && studyMode === 'writing' 
                  ? 'bg-pink-600 text-white shadow-sm shadow-pink-500/30 border-pink-500' 
                  : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${appView === 'study' && studyMode === 'writing' ? 'bg-white' : 'bg-pink-500'}`}></div>
              <span className="truncate">Escrita</span>
            </button>

            <button
              onClick={() => { setAppView('study'); setStudyMode('conjugation'); }}
              className={`flex justify-center items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all border min-w-0 touch-manipulation ${
                appView === 'study' && studyMode === 'conjugation' 
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30 border-blue-500' 
                  : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Table size={14} className={`flex-shrink-0 ${appView === 'study' && studyMode === 'conjugation' ? 'text-white' : 'text-blue-500'}`} />
              <span className="truncate">Conjugar</span>
            </button>

            <button
              onClick={() => { setAppView('study'); setStudyMode('fillblank'); }}
              className={`flex justify-center items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all border min-w-0 touch-manipulation ${
                appView === 'study' && studyMode === 'fillblank' 
                  ? 'bg-teal-600 text-white shadow-sm shadow-teal-500/30 border-teal-500' 
                  : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Edit3 size={14} className={`flex-shrink-0 ${appView === 'study' && studyMode === 'fillblank' ? 'text-white' : 'text-teal-500'}`} />
              <span className="truncate">Lacuna</span>
            </button>

            <button
              onClick={() => { setAppView('study'); setStudyMode('auxiliary'); }}
              className={`flex justify-center items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all border min-w-0 touch-manipulation ${
                appView === 'study' && studyMode === 'auxiliary' 
                  ? 'bg-orange-600 text-white shadow-sm shadow-orange-500/30 border-orange-500' 
                  : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              <GitBranch size={14} className={`flex-shrink-0 ${appView === 'study' && studyMode === 'auxiliary' ? 'text-white' : 'text-orange-500'}`} />
              <span className="truncate">Auxiliar</span>
            </button>

            <div className="w-full h-px bg-white/10 sm:hidden"></div>
            <div className="w-px h-8 bg-white/10 mx-1 self-center hidden sm:block"></div>
            
            <button
              onClick={() => setAppView('learned')}
              className={`flex justify-center items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all border min-w-0 touch-manipulation ${
                appView === 'learned' 
                  ? 'bg-green-600 text-white shadow-sm shadow-green-500/30 border-green-500' 
                  : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${appView === 'learned' ? 'bg-white' : 'bg-green-500'}`}></div>
              <span className="truncate">Aprendidos</span>
            </button>

            <button
              onClick={() => setAppView('lists')}
              className={`flex justify-center items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all border min-w-0 touch-manipulation ${
                appView === 'lists' 
                  ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/30 border-indigo-500' 
                  : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              <ListMusic size={14} className={`flex-shrink-0 ${appView === 'lists' ? 'text-white' : 'text-indigo-500'}`} />
              <span className="truncate">Listas</span>
            </button>
          </div>
        </header>

        {appView === 'study' && (
          <main>
            <LevelSelector
              levels={LEVELS}
              selectedLevel={selectedLevel}
              onSelectLevel={handleLevelChange}
              selectedPrefixes={selectedPrefixes}
              onTogglePrefix={togglePrefix}
              prefixCounts={prefixCounts}
              listName={listName}
            />

            <div className="flex flex-col sm:flex-row justify-between items-center w-full max-w-md mx-auto mb-6 gap-2 sm:gap-4">
              <div className="text-xs sm:text-sm text-slate-400 text-center sm:text-left w-full sm:w-auto">
                Cartão{" "}
                <span className="font-bold text-white">
                  {safeCurrentIndex + 1}
                </span>{" "}
                de {filteredVerbs.length}
              </div>

              <div className="flex gap-2 w-full sm:w-auto justify-center">
                <button
                  onClick={handleShuffle}
                  title="Embaralhar cartas"
                  className="flex items-center justify-center p-2 rounded-lg text-slate-400 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-colors flex-shrink-0 touch-manipulation"
                >
                  <Shuffle size={16} />
                </button>

                <button
                  onClick={() => setShowOnlyUnlearned(!showOnlyUnlearned)}
                  className={`flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors flex-shrink-0 touch-manipulation flex-1 sm:flex-initial ${
                    showOnlyUnlearned
                      ? "bg-secondary-500/20 text-secondary-300 border border-secondary-500/30"
                      : "bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {showOnlyUnlearned ? (
                    <Filter size={16} />
                  ) : (
                    <FilterX size={16} />
                  )}
                  <span className="truncate">{showOnlyUnlearned ? "Mostrar todos" : "Ocultar aprendidos"}</span>
                </button>
              </div>
            </div>

            {filteredVerbs.length > 0 ? (
              <div className="animate-fade-in-up">
                <ProgressBar
                  current={learnedInLevelCount}
                  total={levelVerbs.length}
                />

                {studyMode === 'flashcard' && (
                  <Flashcard
                    verb={filteredVerbs[safeCurrentIndex]}
                    onNext={handleNext}
                    onPrev={handlePrev}
                    onKnow={handleKnow}
                    onDontKnow={handleDontKnow}
                    isLearned={isLearned(filteredVerbs[safeCurrentIndex].id)}
                    isFavorite={isFavorite(filteredVerbs[safeCurrentIndex].id)}
                    onToggleFavorite={toggleFavorite}
                    streak={getStreak(filteredVerbs[safeCurrentIndex].id)}
                  />
                )}
                
                {studyMode === 'quiz' && (
                  <QuizMode 
                    verb={filteredVerbs[safeCurrentIndex]}
                    levelVerbs={levelVerbs}
                    onCorrect={() => handleKnow(filteredVerbs[safeCurrentIndex].id)}
                    onIncorrect={() => handleDontKnow(filteredVerbs[safeCurrentIndex].id)}
                  />
                )}

                {studyMode === 'writing' && (
                  <WritingMode 
                    verb={filteredVerbs[safeCurrentIndex]}
                    onCorrect={() => handleKnow(filteredVerbs[safeCurrentIndex].id)}
                    onIncorrect={() => handleDontKnow(filteredVerbs[safeCurrentIndex].id)}
                  />
                )}

                {studyMode === 'conjugation' && (
                  <ConjugationMode 
                    verb={filteredVerbs[safeCurrentIndex]}
                    onCorrect={() => handleKnow(filteredVerbs[safeCurrentIndex].id)}
                    onIncorrect={() => handleDontKnow(filteredVerbs[safeCurrentIndex].id)}
                  />
                )}

                {studyMode === 'fillblank' && (
                  <FillBlankMode 
                    verb={filteredVerbs[safeCurrentIndex]}
                    onCorrect={() => handleKnow(filteredVerbs[safeCurrentIndex].id)}
                    onIncorrect={() => handleDontKnow(filteredVerbs[safeCurrentIndex].id)}
                  />
                )}

                {studyMode === 'auxiliary' && (
                  <AuxiliaryMode 
                    verb={filteredVerbs[safeCurrentIndex]}
                    onCorrect={() => handleKnow(filteredVerbs[safeCurrentIndex].id)}
                    onIncorrect={() => handleDontKnow(filteredVerbs[safeCurrentIndex].id)}
                  />
                )}
              </div>
            ) : (
              <div className="text-center py-12 glassmorphism rounded-2xl mt-8">
                <p className="text-slate-300 text-lg mb-2">Parabéns! 🎉</p>
                <p className="text-slate-400">
                  Você já aprendeu todos os verbos deste filtro.
                </p>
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
        )}

        {appView === 'learned' && (
          <LearnedTab 
            allVerbs={verbs} 
            learnedVerbIds={learnedVerbs} 
            learnedCounts={learnedCounts} 
          />
        )}

        {appView === 'lists' && (
          <ListsTab 
            builtInLists={BUILT_IN_LISTS}
            customLists={customLists}
            onAddList={addList}
            onRemoveList={removeList}
            onStudyList={(listId) => {
              setSelectedLevel(`list:${listId}`);
              setAppView('study');
            }}
          />
        )}
      </div>

      <StatsModal 
        isOpen={isStatsOpen}
        onClose={() => setIsStatsOpen(false)}
        studiedToday={getTodayStats()?.studied || 0}
        correctToday={getTodayStats()?.correct || 0}
        incorrectToday={getTodayStats()?.incorrect || 0}
        streakDays={getDayStreak()}
        byLevel={getTodayStats()?.byLevel || null}
        learnedSeparablesCount={learnedSeparablesCount}
        totalSeparables={totalSeparables}
      />
    </div>
  );
}

export default App;
