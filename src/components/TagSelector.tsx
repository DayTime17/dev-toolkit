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
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => handleSelectTag(tag)}
          onMouseEnter={() => setHoveredTag(tag)}
          onMouseLeave={() => setHoveredTag(null)}
          className={`group relative px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2.5 transition-all duration-300
                      ${currentTag === tag ? 'shadow-lg' : ''}`}
          style={{
            backgroundColor: currentTag === tag ? '#FF7B7B' : 'rgba(255, 255, 255, 0.04)',
            border: `1px solid ${currentTag === tag ? 'transparent' : 'rgba(255, 255, 255, 0.08)'}`,
            boxShadow: currentTag === tag 
              ? '0 0 20px rgba(255, 123, 123, 0.35), 0 4px 16px rgba(0, 0, 0, 0.2)' 
              : undefined,
            transform: hoveredTag === tag && currentTag !== tag ? 'scale(1.05)' : 'scale(1)',
          }}
        >
          <div 
            className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
            style={{
              background: currentTag === tag 
                ? 'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, transparent 100%)' 
                : 'rgba(255,255,255,0.05)',
            }}
          />
          
          <Tag 
            size={14} 
            className={`relative z-10 transition-colors duration-300 ${currentTag === tag ? 'text-white' : 'text-white/40 group-hover:text-white/60'}`} 
          />
          
          <span className={`relative z-10 transition-colors duration-300 ${currentTag === tag ? 'text-white' : 'text-white/70 group-hover:text-white/90'}`}>
            {tag}
          </span>
          
          {currentTag === tag && (
            <div 
              className="absolute -inset-px rounded-full opacity-30 blur-sm"
              style={{
                background: 'linear-gradient(135deg, #FF7B7B 0%, #FFB8B8 50%, #FF7B7B 100%)',
                animation: 'gradient-shift 4s ease infinite',
                backgroundSize: '200% 200%',
              }}
            />
          )}
        </button>
      ))}
      
      {!showAddInput ? (
        <button
          onClick={() => {
            playClickSound();
            setShowAddInput(true);
          }}
          className="group px-5 py-2.5 rounded-full text-sm bg-white/4 text-white/40 hover:bg-white/8 hover:text-white/60 transition-all duration-300 flex items-center gap-2.5"
          style={{
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <Plus size={14} className="transition-transform duration-300 group-hover:rotate-90" />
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
            className="px-5 py-2.5 rounded-full text-sm bg-white/8 border border-white/15 text-white/90 placeholder:text-white/30 
                       focus:outline-none focus:border-white/30 focus:bg-white/12 transition-all duration-300 w-36"
            autoFocus
          />
          <button
            onClick={handleAddTag}
            className="px-3.5 py-2.5 rounded-full text-sm bg-white/8 text-white/50 hover:text-white hover:bg-white/15 transition-all duration-300 hover:scale-105"
            style={{
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <Plus size={14} />
          </button>
          <button
            onClick={() => {
              playClickSound();
              setShowAddInput(false);
            }}
            className="px-3.5 py-2.5 rounded-full text-sm bg-white/8 text-white/50 hover:text-white hover:bg-white/15 transition-all duration-300 hover:scale-105"
            style={{
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}