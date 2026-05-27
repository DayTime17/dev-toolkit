import { Settings } from 'lucide-react';
import { useTimer } from '../hooks/useTimer';
import { useTimerStore } from '../store/timerStore';
import { TimerCircle } from '../components/TimerCircle';
import { TimerControls } from '../components/TimerControls';
import { PomodoroCounter } from '../components/PomodoroCounter';
import { StatusBadge } from '../components/StatusBadge';
import { SettingsModal } from '../components/SettingsModal';
import { playClickSound } from '../utils/audio';

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function Home() {
  const { timeLeft, isRunning, completedPomodoros, status, settings, toggleTimer, reset, resetPomodoroCount, skipToNext } =
    useTimer();
  const { toggleSettings } = useTimerStore();

  const totalDuration =
    status === 'focus'
      ? settings.focusDuration * 60
      : status === 'shortBreak'
      ? settings.shortBreakDuration * 60
      : settings.longBreakDuration * 60;

  const progress = totalDuration > 0 ? timeLeft / totalDuration : 0;

  const handleOpenSettings = () => {
    playClickSound();
    toggleSettings(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[#1A1A2E]" />
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[128px] opacity-10"
        style={{ background: status === 'focus' ? '#FF6B6B' : '#27AE60' }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full blur-[96px] opacity-5"
        style={{ background: '#8B5CF6' }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Status badge */}
        <StatusBadge />

        {/* Timer circle */}
        <TimerCircle
          progress={progress}
          timeDisplay={formatTime(timeLeft)}
          status={status}
        />

        {/* Controls */}
        <TimerControls
          isRunning={isRunning}
          onToggle={toggleTimer}
          onResetTime={reset}
          onResetPomodoros={resetPomodoroCount}
          onSkip={skipToNext}
        />

        {/* Pomodoro counter */}
        <PomodoroCounter completed={completedPomodoros} />
      </div>

      {/* Settings button */}
      <button
        onClick={handleOpenSettings}
        className="fixed top-6 right-6 w-10 h-10 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 
                   flex items-center justify-center text-white/50 hover:text-white
                   hover:bg-white/10 hover:border-white/20 transition-all duration-200"
        aria-label="打开设置"
      >
        <Settings size={18} />
      </button>

      {/* Settings modal */}
      <SettingsModal />
    </div>
  );
}
