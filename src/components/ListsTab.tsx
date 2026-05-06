import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Plus, X, Search, Trash2 } from 'lucide-react';
import type { BuiltInList, CustomList } from '../hooks/useCustomLists';
import { verbs } from '../data/verbs';

interface ListsTabProps {
  builtInLists: BuiltInList[];
  customLists: CustomList[];
  onAddList: (name: string, icon: string, verbIds: string[]) => void;
  onRemoveList: (id: string) => void;
  onStudyList: (listId: string, listName: string) => void;
}

const ICONS = ['📚', '⭐', '🔥', '🎯', '✈️', '💼', '🏡', '🗣️'];

export function ListsTab({ builtInLists, customLists, onAddList, onRemoveList, onStudyList }: ListsTabProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newListName, setNewListName] = useState('');
  const [newListIcon, setNewListIcon] = useState(ICONS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVerbIds, setSelectedVerbIds] = useState<string[]>([]);

  const filteredVerbs = verbs.filter(v => 
    v.infinitive.toLowerCase().includes(searchQuery.toLowerCase()) || 
    v.translation.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 15); // Show top 15 results

  const handleCreate = () => {
    if (newListName.trim() && selectedVerbIds.length >= 3 && selectedVerbIds.length <= 50) {
      onAddList(newListName.trim(), newListIcon, selectedVerbIds);
      setIsModalOpen(false);
      setNewListName('');
      setSearchQuery('');
      setSelectedVerbIds([]);
    }
  };

  const toggleVerb = (id: string) => {
    setSelectedVerbIds(prev => 
      prev.includes(id) 
        ? prev.filter(v => v !== id)
        : prev.length < 50 ? [...prev, id] : prev
    );
  };

  const allLists = [...builtInLists, ...customLists];

  return (
    <div className="w-full max-w-4xl mx-auto pb-20">
      <div className="flex justify-between items-end mb-6 mt-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Coleções</h2>
          <p className="text-slate-400 text-sm mt-1">Estude grupos específicos de verbos</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl transition-colors font-medium shadow-lg shadow-indigo-500/20 touch-manipulation"
        >
          <Plus size={18} /> Nova Lista
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {allLists.map((list) => {
          const isBuiltIn = 'isBuiltIn' in list;
          
          // Calculate average level
          const listVerbs = verbs.filter(v => list.verbIds.includes(v.id));
          const levels = listVerbs.map(v => v.level);
          const levelCount = levels.reduce((acc, l) => { acc[l] = (acc[l] || 0) + 1; return acc; }, {} as Record<string, number>);
          const mostCommonLevel = Object.entries(levelCount).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Misto';

          return (
            <motion.div
              key={list.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glassmorphism rounded-2xl p-5 flex flex-col relative group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-2xl">
                    {list.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg leading-tight">{list.name}</h3>
                    <p className="text-slate-400 text-xs mt-1">{list.verbIds.length} verbos</p>
                  </div>
                </div>
                {!isBuiltIn && (
                  <button 
                    onClick={() => onRemoveList(list.id)}
                    className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100 touch-manipulation"
                    title="Excluir lista"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 mb-6">
                <span className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] text-slate-300 font-medium">
                  Nível: {mostCommonLevel}
                </span>
                {isBuiltIn && (
                  <span className="px-2 py-1 bg-indigo-500/20 border border-indigo-500/30 rounded-md text-[10px] text-indigo-300 font-medium">
                    Padrão
                  </span>
                )}
              </div>

              <div className="mt-auto pt-2 border-t border-white/5">
                <button
                  onClick={() => onStudyList(list.id, list.name)}
                  className="w-full py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-colors font-medium flex items-center justify-center gap-2 touch-manipulation"
                >
                  <Play size={16} className="text-indigo-400" /> Estudar Agora
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Modal Nova Lista */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-slate-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-5 border-b border-white/10 flex justify-between items-center bg-slate-800/50">
                <h3 className="text-xl font-bold text-white">Criar Nova Lista</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white p-1 touch-manipulation">
                  <X size={20} />
                </button>
              </div>

              <div className="p-5 overflow-y-auto flex-1">
                <div className="mb-5">
                  <label className="block text-sm font-medium text-slate-300 mb-2">Nome da Lista</label>
                  <input
                    type="text"
                    value={newListName}
                    onChange={e => setNewListName(e.target.value)}
                    placeholder="Ex: Verbos difíceis da aula 3"
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-300 mb-2">Ícone</label>
                  <div className="flex gap-2">
                    {ICONS.map(icon => (
                      <button
                        key={icon}
                        onClick={() => setNewListIcon(icon)}
                        className={`w-10 h-10 rounded-lg text-xl flex items-center justify-center transition-colors touch-manipulation ${
                          newListIcon === icon ? 'bg-indigo-600 border border-indigo-400' : 'bg-slate-950 border border-white/10 hover:bg-white/5'
                        }`}
                      >
                        {icon}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Buscar Verbos <span className="text-xs text-slate-500 font-normal">({selectedVerbIds.length}/50)</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder="Busque por alemão ou português..."
                      className="w-full bg-slate-950 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white outline-none focus:border-indigo-500 transition-colors"
                    />
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                <div className="border border-white/5 rounded-xl bg-slate-950/50 p-2 min-h-[120px] max-h-[160px] overflow-y-auto mb-4">
                  {searchQuery.trim() ? (
                    <div className="flex flex-col gap-1">
                      {filteredVerbs.map(v => (
                        <button
                          key={v.id}
                          onClick={() => toggleVerb(v.id)}
                          className={`flex justify-between items-center px-3 py-2 rounded-lg text-sm transition-colors text-left touch-manipulation ${
                            selectedVerbIds.includes(v.id) 
                              ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' 
                              : 'hover:bg-white/5 text-slate-300'
                          }`}
                        >
                          <span><strong className="text-white">{v.infinitive}</strong> - {v.translation}</span>
                          <span className="text-[10px] px-1.5 py-0.5 bg-white/10 rounded">{v.level}</span>
                        </button>
                      ))}
                      {filteredVerbs.length === 0 && (
                        <div className="text-center py-4 text-slate-500 text-sm">Nenhum verbo encontrado.</div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-slate-500 text-sm">
                      Digite para buscar verbos e adicioná-los à lista.
                    </div>
                  )}
                </div>

                {selectedVerbIds.length > 0 && (
                  <div>
                    <h4 className="text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">Verbos Selecionados</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedVerbIds.map(id => {
                        const v = verbs.find(verb => verb.id === id);
                        if (!v) return null;
                        return (
                          <div key={id} className="flex items-center gap-1 bg-white/10 border border-white/10 rounded-full px-3 py-1">
                            <span className="text-xs text-white">{v.infinitive}</span>
                            <button onClick={() => toggleVerb(id)} className="text-slate-400 hover:text-red-400 ml-1 touch-manipulation">
                              <X size={12} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="p-5 border-t border-white/10 bg-slate-800/50">
                <button
                  onClick={handleCreate}
                  disabled={!newListName.trim() || selectedVerbIds.length < 3}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/50 text-white font-bold rounded-xl transition-colors disabled:cursor-not-allowed touch-manipulation"
                >
                  {selectedVerbIds.length < 3 ? 'Selecione pelo menos 3 verbos' : 'Criar Lista'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
