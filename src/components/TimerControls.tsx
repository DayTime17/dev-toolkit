import { useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';
import { playClickSound } from '../utils/audio';

interface TimerControlsProps {
  isRunning: boolean;
  onToggle: () => void;
  onResetTime: () => void;
  onSkip: () => void;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export function TimerControls({
  isRunning,
  onToggle,
  onResetTime,
  onSkip,
}: TimerControlsProps) {
  const [activeButton, setActiveButton] = useState<string | null>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const createRipple = useCallback((buttonId: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    
    setRipples(prev => [...prev, { id, x, y }]);
    
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== id));
    }, 600);
  }, []);

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    playClickSound();
    createRipple('toggle', e);
    setActiveButton('toggle');
    onToggle();
    setTimeout(() => setActiveButton(null), 200);
  };

  const handleResetTime = (e: React.MouseEvent<HTMLButtonElement>) => {
    playClickSound();
    createRipple('reset', e);
    setActiveButton('reset');
    onResetTime();
    setTimeout(() => setActiveButton(null), 200);
  };

  const handleSkip = (e: React.MouseEvent<HTMLButtonElement>) => {
    playClickSound();
    createRipple('skip', e);
    setActiveButton('skip');
    onSkip();
    setTimeout(() => setActiveButton(null), 200);
  };

  return (
    <div className="flex items-center gap-6">
      <button
        onClick={handleResetTime}
        className={`group relative w-13 h-13 rounded-full flex items-center justify-center transition-all duration-300
                    ${activeButton === 'reset' ? 'scale-90' : 'hover:scale-105'}
                    overflow-hidden`}
        aria-label="重置时间"
        style={{
          background: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-all duration-300" />
        
        {ripples.map(ripple => (
          <span
            key={ripple.id}
            className="absolute w-4 h-4 rounded-full bg-white/20 animate-ripple"
            style={{ left: ripple.x - 8, top: ripple.y - 8 }}
          />
        ))}
        
        <RotateCcw 
          size={18} 
          className="relative z-10 text-white/50 group-hover:text-white transition-colors duration-300" 
        />
        
        <div 
          className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: 'radial-gradient(circle at center, rgba(255,255,255,0.08) 0%, transparent 70%)',
          }}
        />
      </button>

      <button
        onClick={handleToggle}
        className={`group relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300
                    ${activeButton === 'toggle' ? 'scale-95' : 'hover:scale-105'}
                    overflow-hidden shadow-2xl`}
        style={{
          background: 'linear-gradient(135deg, #FF7B7B 0%, #FF9F9F 40%, #FFB8B8 100%)',
          boxShadow: isRunning 
            ? '0 0 35px rgba(255, 123, 123, 0.4), 0 12px 48px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255,255,255,0.2)' 
            : '0 0 25px rgba(255, 123, 123, 0.3), 0 8px 32px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255,255,255,0.2)',
        }}
        aria-label={isRunning ? '暂停' : '开始'}
      >
        <div 
          className={`absolute inset-0 rounded-full ${isRunning ? 'animate-pulse-soft' : ''}`}
          style={{
            background: 'radial-gradient(circle at center, rgba(255,255,255,0.15) 0%, transparent 60%)',
          }}
        />
        
        {ripples.map(ripple => (
          <span
            key={ripple.id}
            className="absolute w-4 h-4 rounded-full bg-white/30 animate-ripple"
            style={{ left: ripple.x - 8, top: ripple.y - 8 }}
          />
        ))}
        
        <div className="absolute inset-0 bg-gradient-to-br from-white/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {isRunning ? (
          <Pause size={32} fill="white" className="relative z-10 text-white transition-all duration-200" />
        ) : (
          <Play size={32} fill="white" className="relative z-10 text-white ml-1 transition-all duration-200" />
        )}
        
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.2) 0%, transparent 50%)',
          }}
        />
        
        <div 
          className="absolute -inset-1 rounded-full opacity-30 blur-sm"
          style={{
            background: 'linear-gradient(135deg, #FF7B7B 0%, #FFB8B8 50%, #FF7B7B 100%)',
            animation: isRunning ? 'gradient-shift 3s ease infinite' : 'none',
            backgroundSize: '200% 200%',
          }}
        />
      </button>

      <button
        onClick={handleSkip}
        className={`group relative w-13 h-13 rounded-full flex items-center justify-center transition-all duration-300
                    ${activeButton === 'skip' ? 'scale-90' : 'hover:scale-105'}
                    overflow-hidden`}
        aria-label="跳到下一阶段"
        style={{
          background: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-all duration-300" />
        
        {ripples.map(ripple => (
          <span
            key={ripple.id}
            className="absolute w-4 h-4 rounded-full bg-white/20 animate-ripple"
            style={{ left: ripple.x - 8, top: ripple.y - 8 }}
          />
        ))}
        
        <SkipForward 
          size={18} 
          className="relative z-10 text-white/50 group-hover:text-white transition-colors duration-300" 
        />
        
        <div 
          className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: 'radial-gradient(circle at center, rgba(255,255,255,0.08) 0%, transparent 70%)',
          }}
        />
      </button>
    </div>
  );
}