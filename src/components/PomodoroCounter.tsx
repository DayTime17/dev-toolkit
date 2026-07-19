import { useState } from 'react';
import { Plus, Minus, RotateCcw } from 'lucide-react';
import { useTimerStore } from '../store/timerStore';
import { playClickSound } from '../utils/audio';

export function PomodoroCounter() {
  const {
    completedPomodoros,
    incrementPomodoros,
    decrementPomodoros,
    resetPomodoros,
  } = useTimerStore();

  const [activeAction, setActiveAction] = useState<string | null>(null);

  const totalDots = 4;
  const completedInCycle = completedPomodoros % 4;

  const handleIncrement = () => {
    playClickSound();
    setActiveAction('increment');
    incrementPomodoros();
    setTimeout(() => setActiveAction(null), 200);
  };

  const handleDecrement = () => {
    playClickSound();
    setActiveAction('decrement');
    decrementPomodoros();
    setTimeout(() => setActiveAction(null), 200);
  };

  const handleReset = () => {
    playClickSound();
    resetPomodoros();
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <span className="text-xs text-white/40 uppercase tracking-widest">今日完成</span>
      
      <div className="flex items-center gap-2.5">
        {Array.from({ length: totalDots }).map((_, index) => (
          <div
            key={index}
            className="relative"
          >
            <div
              className={`w-3.5 h-3.5 rounded-full transition-all duration-500 ${
                index < completedInCycle
                  ? 'scale-110'
                  : 'bg-white/8 border border-white/10'
              }`}
              style={{
                backgroundColor: index < completedInCycle ? '#FF7B7B' : undefined,
                boxShadow: index < completedInCycle 
                  ? '0 0 12px rgba(255, 123, 123, 0.5), 0 0 24px rgba(255, 123, 123, 0.2)' 
                  : undefined,
                transitionDelay: `${index * 80}ms`,
              }}
            >
              {index < completedInCycle && (
                <div className="absolute inset-0 rounded-full bg-white/30 animate-pulse-soft" />
              )}
            </div>
            
            {index < completedInCycle && (
              <div 
                className="absolute inset-0 rounded-full animate-ping opacity-20"
                style={{ backgroundColor: '#FF7B7B' }}
              />
            )}
          </div>
        ))}
      </div>
      
      <div className="flex items-center gap-4">
        <button
          onClick={handleDecrement}
          disabled={completedPomodoros === 0}
          className={`group relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
                      ${activeAction === 'decrement' ? 'scale-90' : 'hover:scale-105'}
                      disabled:opacity-25 disabled:cursor-not-allowed disabled:hover:scale-100
                      overflow-hidden`}
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}
          title="减少一个番茄"
        >
          <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-all duration-300" />
          <Minus size={14} className="relative z-10 text-white/40 group-hover:text-white/70 transition-colors" />
        </button>
        
        <div className="relative">
          <span 
            className="text-2xl font-light text-white w-16 text-center"
            style={{ fontFamily: "'Space Grotesk', monospace" }}
          >
            {completedPomodoros}
          </span>
          <div 
            className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-10 h-0.5 rounded-full"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
            }}
          />
        </div>
        
        <button
          onClick={handleIncrement}
          className={`group relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
                      ${activeAction === 'increment' ? 'scale-90' : 'hover:scale-105'}
                      overflow-hidden`}
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}
          title="增加一个番茄"
        >
          <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-all duration-300" />
          <Plus size={14} className="relative z-10 text-white/40 group-hover:text-white/70 transition-colors" />
        </button>
      </div>
      
      <button
        onClick={handleReset}
        className="group flex items-center gap-1.5 text-xs text-white/30 hover:text-white/50 transition-colors duration-200"
        title="重置番茄计数"
      >
        <RotateCcw size={12} className="group-hover:rotate-[-360deg] transition-transform duration-500" />
        <span>重置</span>
      </button>
    </div>
  );
}