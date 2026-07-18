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
    <div className="flex flex-col items-center gap-3">
      <span className="text-xs text-white/40 uppercase tracking-widest">今日完成</span>
      <div className="flex items-center gap-2">
        {Array.from({ length: totalDots }).map((_, index) => (
          <div
            key={index}
            className={`relative w-3 h-3 rounded-full transition-all duration-400 ${
              index < completedInCycle
                ? 'scale-110'
                : 'bg-white/10 border border-white/10'
            }`}
            style={{
              backgroundColor: index < completedInCycle ? '#FF6B6B' : undefined,
              boxShadow: index < completedInCycle ? '0 0 10px rgba(255, 107, 107, 0.5)' : undefined,
              transitionDelay: `${index * 50}ms`,
            }}
          >
            {index < completedInCycle && (
              <div className="absolute inset-0 rounded-full bg-white/30 animate-pulse-soft" />
            )}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={handleDecrement}
          disabled={completedPomodoros === 0}
          className={`group relative w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300
                      ${activeAction === 'decrement' ? 'scale-90' : 'hover:scale-105'}
                      disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100`}
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
          title="减少一个番茄"
        >
          <Minus size={14} className="text-white/50 group-hover:text-white transition-colors" />
        </button>
        <div className="relative">
          <span 
            className="text-xl font-medium text-white w-14 text-center"
            style={{ fontFamily: "'Space Grotesk', monospace" }}
          >
            {completedPomodoros}
          </span>
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-white/10 rounded-full" />
        </div>
        <button
          onClick={handleIncrement}
          className={`group relative w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300
                      ${activeAction === 'increment' ? 'scale-90' : 'hover:scale-105'}`}
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
          title="增加一个番茄"
        >
          <Plus size={14} className="text-white/50 group-hover:text-white transition-colors" />
        </button>
      </div>
      <button
        onClick={handleReset}
        className="flex items-center gap-1 text-xs text-white/30 hover:text-white/50 transition-colors duration-200"
        title="重置番茄计数"
      >
        <RotateCcw size={12} />
        <span>重置</span>
      </button>
    </div>
  );
}
