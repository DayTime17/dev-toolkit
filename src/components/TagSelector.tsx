import { useState } from 'react';
import { Tag, Plus, X } from 'lucide-react';
import { useTimerStore } from '../store/timerStore';
import { playClickSound } from '../utils/audio';

export function TagSelector() {
  const { tags, currentTag, setCurrentTag, addTag } = useTimerStore();
  const [showAddInput, setShowAddInput] = useState(false);
  const [newTag, setNewTag] = useState('');
  const [hoveredTag, setHoveredTag] = useState<string | null>(null);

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
          onMouseEnter={() => setHoveredTag(tag)}
          onMouseLeave={() => setHoveredTag(null)}
          className={`group relative px-4 py-2 rounded-full text-sm flex items-center gap-2 transition-all duration-300 ${
            currentTag === tag
              ? 'shadow-lg'
              : 'bg-white/5 hover:bg-white/10'
          }`}
          style={{
            backgroundColor: currentTag === tag ? '#FF6B6B' : undefined,
            boxShadow: currentTag === tag ? '0 0 20px rgba(255, 107, 107, 0.4)' : undefined,
            transform: hoveredTag === tag && currentTag !== tag ? 'scale(1.05)' : 'scale(1)',
          }}
        >
          <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
            style={{
              background: currentTag === tag 
                ? 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 100%)' 
                : 'rgba(255,255,255,0.05)',
            }}
          />
          <Tag size={14} className={currentTag === tag ? 'text-white' : 'text-white/50'} />
          <span className={currentTag === tag ? 'text-white' : 'text-white/70'}>{tag}</span>
        </button>
      ))}
      {!showAddInput ? (
        <button
          onClick={() => {
            playClickSound();
            setShowAddInput(true);
          }}
          className="group px-4 py-2 rounded-full text-sm bg-white/5 text-white/40 hover:bg-white/10 hover:text-white/60 transition-all duration-300 flex items-center gap-2"
        >
          <Plus size={14} />
          <span>添加标签</span>
        </button>
      ) : (
        <div className="flex gap-2 animate-scale-in">
          <input
            type="text"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="新标签"
            className="px-4 py-2 rounded-full text-sm bg-white/10 border border-white/20 text-white/90 placeholder:text-white/30 
                       focus:outline-none focus:border-white/40 focus:bg-white/15 transition-all duration-300 w-36"
            autoFocus
          />
          <button
            onClick={handleAddTag}
            className="px-3 py-2 rounded-full text-sm bg-white/10 text-white/50 hover:text-white hover:bg-white/20 transition-all duration-300 hover:scale-105"
          >
            <Plus size={14} />
          </button>
          <button
            onClick={() => {
              playClickSound();
              setShowAddInput(false);
            }}
            className="px-3 py-2 rounded-full text-sm bg-white/10 text-white/50 hover:text-white hover:bg-white/20 transition-all duration-300 hover:scale-105"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
