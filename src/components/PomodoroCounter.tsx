interface PomodoroCounterProps {
  completed: number;
}

export function PomodoroCounter({ completed }: PomodoroCounterProps) {
  const totalDots = 4;
  const completedInCycle = completed % 4;

  return (
    <div className="flex flex-col items-center gap-2">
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
      <span className="text-sm text-white/50 mt-1">
        {completed} 个番茄
      </span>
    </div>
  );
}
