import { useState } from 'react';
import { Tag, Plus, X } from 'lucide-react';
import { useTimerStore } from '../store/timerStore';
import { playClickSound } from '../utils/audio';

export function TagSelector() {
  const { tags, currentTag, setCurrentTag, addTag } = useTimerStore();
  const [showAddInput, setShowAddInput] = useState(false);
  const [newTag, setNewTag] = useState('');

  const handleSelectTag = (tag: string) => {
    playClickSound();
    setCurrentTag(currentTag === tag ? '' : tag);
  };

  const handleAddTag = () => {
    if (newTag.trim()) {
      playClickSound();
      addTag(newTag.trim());
      setCurrentTag(newTag.trim());
      setNewTag('');
      setShowAddInput(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddTag();
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => handleSelectTag(tag)}
          className={`px-3 py-1.5 rounded-full text-sm flex items-center gap-1.5 transition-all ${
            currentTag === tag
              ? 'bg-red-400 text-white shadow-lg shadow-red-500/30'
              : 'bg-white/10 text-white/70 hover:bg-white/20'
          }`}
        >
          <Tag size={14} />
          <span>{tag}</span>
        </button>
      ))}
      {!showAddInput ? (
        <button
          onClick={() => {
            playClickSound();
            setShowAddInput(true);
          }}
          className="px-3 py-1.5 rounded-full text-sm bg-white/5 text-white/40 hover:bg-white/10 hover:text-white/60 transition-all flex items-center gap-1.5"
        >
          <Plus size={14} />
          <span>添加标签</span>
        </button>
      ) : (
        <div className="flex gap-2">
          <input
            type="text"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="新标签"
            className="px-3 py-1.5 rounded-full text-sm bg-white/10 border border-white/20 text-white/70 placeholder:text-white/30 focus:outline-none focus:border-white/40 w-32"
            autoFocus
          />
          <button
            onClick={handleAddTag}
            className="px-3 py-1.5 rounded-full text-sm bg-white/10 text-white/50 hover:text-white hover:bg-white/20 transition-all"
          >
            <Plus size={14} />
          </button>
          <button
            onClick={() => {
              playClickSound();
              setShowAddInput(false);
            }}
            className="px-3 py-1.5 rounded-full text-sm bg-white/10 text-white/50 hover:text-white hover:bg-white/20 transition-all"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}