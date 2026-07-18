import { Plus, Minus, RotateCcw } from 'lucide-react';
import { useTimerStore } from '../store/timerStore';

export function PomodoroCounter() {
  const {
    completedPomodoros,
    incrementPomodoros,
    decrementPomodoros,
    resetPomodoros,
  } = useTimerStore();

  const totalDots = 4;
  const completedInCycle = completedPomodoros % 4;

  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-xs text-white/40 uppercase tracking-widest">今日完成</span>
      <div className="flex items-center gap-2">
        {Array.from({ length: totalDots }).map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index < completedInCycle
                ? 'bg-red-400 shadow-md shadow-red-400/50 scale-110'
                : 'bg-white/10 border border-white/10'
            }`}
          />
        ))}
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={decrementPomodoros}
          disabled={completedPomodoros === 0}
          className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          title="减少一个番茄"
        >
          <Minus size={14} />
        </button>
        <span className="text-lg font-medium text-white w-12 text-center">
          {completedPomodoros}
        </span>
        <button
          onClick={incrementPomodoros}
          className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
          title="增加一个番茄"
        >
          <Plus size={14} />
        </button>
      </div>
      <button
        onClick={resetPomodoros}
        className="flex items-center gap-1 text-xs text-white/30 hover:text-white/50 transition-colors"
        title="重置番茄计数"
      >
        <RotateCcw size={12} />
        <span>重置</span>
      </button>
    </div>
  );
}
