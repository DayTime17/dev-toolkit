import { useState } from 'react';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';
import { playClickSound } from '../utils/audio';

interface TimerControlsProps {
  isRunning: boolean;
  onToggle: () => void;
  onResetTime: () => void;
  onSkip: () => void;
}

export function TimerControls({
  isRunning,
  onToggle,
  onResetTime,
  onSkip,
}: TimerControlsProps) {
  const [activeButton, setActiveButton] = useState<string | null>(null);

  const handleToggle = () => {
    playClickSound();
    setActiveButton('toggle');
    onToggle();
    setTimeout(() => setActiveButton(null), 200);
  };

  const handleResetTime = () => {
    playClickSound();
    setActiveButton('reset');
    onResetTime();
    setTimeout(() => setActiveButton(null), 200);
  };

  const handleSkip = () => {
    playClickSound();
    setActiveButton('skip');
    onSkip();
    setTimeout(() => setActiveButton(null), 200);
  };

  return (
    <div className="flex items-center gap-5">
      <button
        onClick={handleResetTime}
        className={`group relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300
                    ${activeButton === 'reset' ? 'scale-90' : 'hover:scale-105'}
                    hover:bg-white/10`}
        aria-label="重置时间"
      >
        <div className="absolute inset-0 rounded-full bg-white/5 border border-white/10 transition-all duration-300 group-hover:border-white/20" />
        <RotateCcw 
          size={18} 
          className="relative z-10 text-white/60 group-hover:text-white transition-colors duration-300" 
        />
        <div className="absolute inset-0 rounded-full bg-white/0 group-hover:bg-white/5 transition-all duration-300" />
      </button>

      <button
        onClick={handleToggle}
        className={`group relative w-18 h-18 rounded-full flex items-center justify-center transition-all duration-300
                    ${activeButton === 'toggle' ? 'scale-95' : 'hover:scale-105'}
                    shadow-2xl`}
        style={{
          background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 50%, #FFA0A0 100%)',
          boxShadow: isRunning 
            ? '0 0 30px rgba(255, 107, 107, 0.4), 0 10px 40px rgba(0, 0, 0, 0.3)' 
            : '0 0 20px rgba(255, 107, 107, 0.3), 0 8px 30px rgba(0, 0, 0, 0.2)',
        }}
        aria-label={isRunning ? '暂停' : '开始'}
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {isRunning ? (
          <Pause size={28} fill="white" className="relative z-10 text-white" />
        ) : (
          <Play size={28} fill="white" className="relative z-10 text-white ml-1" />
        )}
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle at center, rgba(255,255,255,0.2) 0%, transparent 70%)',
          }}
        />
      </button>

      <button
        onClick={handleSkip}
        className={`group relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300
                    ${activeButton === 'skip' ? 'scale-90' : 'hover:scale-105'}
                    hover:bg-white/10`}
        aria-label="跳到下一阶段"
      >
        <div className="absolute inset-0 rounded-full bg-white/5 border border-white/10 transition-all duration-300 group-hover:border-white/20" />
        <SkipForward 
          size={18} 
          className="relative z-10 text-white/60 group-hover:text-white transition-colors duration-300" 
        />
        <div className="absolute inset-0 rounded-full bg-white/0 group-hover:bg-white/5 transition-all duration-300" />
      </button>
    </div>
  );
}
