import { Play, Pause, RotateCcw, SkipForward, Hash } from 'lucide-react';
import { playClickSound } from '../utils/audio';

interface TimerControlsProps {
  isRunning: boolean;
  onToggle: () => void;
  onResetTime: () => void;
  onResetPomodoros: () => void;
  onSkip: () => void;
}

export function TimerControls({
  isRunning,
  onToggle,
  onResetTime,
  onResetPomodoros,
  onSkip,
}: TimerControlsProps) {
  const handleToggle = () => {
    playClickSound();
    onToggle();
  };

  const handleResetTime = () => {
    playClickSound();
    onResetTime();
  };

  const handleResetPomodoros = () => {
    playClickSound();
    onResetPomodoros();
  };

  const handleSkip = () => {
    playClickSound();
    onSkip();
  };

  return (
    <div className="flex items-center gap-4">
      {/* Reset time button */}
      <button
        onClick={handleResetTime}
        className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 
                   flex items-center justify-center text-white/60 hover:text-white
                   hover:bg-white/10 hover:border-white/20 transition-all duration-200
                   hover:scale-105 active:scale-95"
        aria-label="重置时间"
      >
        <RotateCcw size={18} />
      </button>

      {/* Play/Pause button */}
      <button
        onClick={handleToggle}
        className="w-16 h-16 rounded-full bg-gradient-to-br from-red-400 to-red-600 
                   flex items-center justify-center text-white shadow-lg shadow-red-500/30
                   hover:shadow-red-500/50 transition-all duration-200
                   hover:scale-105 active:scale-95"
        aria-label={isRunning ? '暂停' : '开始'}
      >
        {isRunning ? <Pause size={24} fill="white" /> : <Play size={24} fill="white" className="ml-1" />}
      </button>

      {/* Skip button */}
      <button
        onClick={handleSkip}
        className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 
                   flex items-center justify-center text-white/60 hover:text-white
                   hover:bg-white/10 hover:border-white/20 transition-all duration-200
                   hover:scale-105 active:scale-95"
        aria-label="跳到下一阶段"
      >
        <SkipForward size={18} />
      </button>

      {/* Reset pomodoro count button */}
      <button
        onClick={handleResetPomodoros}
        className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 
                   flex items-center justify-center text-white/60 hover:text-white
                   hover:bg-white/10 hover:border-white/20 transition-all duration-200
                   hover:scale-105 active:scale-95"
        aria-label="重置番茄计数"
      >
        <Hash size={18} />
      </button>
    </div>
  );
}
