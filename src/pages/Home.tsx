import { Settings, BookOpen } from 'lucide-react';
import { useTimer } from '../hooks/useTimer';
import { useTimerStore } from '../store/timerStore';
import { TimerCircle } from '../components/TimerCircle';
import { TimerControls } from '../components/TimerControls';
import { PomodoroCounter } from '../components/PomodoroCounter';
import { StatusBadge } from '../components/StatusBadge';
import { SettingsModal } from '../components/SettingsModal';
import { PomodoroRecords } from '../components/PomodoroRecords';
import { WallpaperSettings } from '../components/WallpaperSettings';
import { TagSelector } from '../components/TagSelector';
import { DraggableWrapper } from '../components/DraggablePanel';
import { playClickSound } from '../utils/audio';

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function Home() {
  const { timeLeft, isRunning, completedPomodoros, status, settings, toggleTimer, reset, skipToNext } =
    useTimer();
  const { toggleSettings, toggleRecords, componentPositions, updateComponentPosition } = useTimerStore();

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

  const handleOpenRecords = () => {
    playClickSound();
    toggleRecords(true);
  };

  const getWallpaperUrl = () => {
    if (settings.useCustomWallpaper) {
      return settings.customWallpaper || settings.selectedWallpaper;
    }
    return null;
  };

  const wallpaperUrl = getWallpaperUrl();

  return (
    <div className="min-h-screen relative overflow-hidden">
      {wallpaperUrl ? (
        <>
          <img
            src={wallpaperUrl}
            alt="Wallpaper"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-[#1A1A2E]" />
          <div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[128px] opacity-10"
            style={{
              background: settings.useCustomColors
                ? settings.customColors[`${status}Primary` as keyof typeof settings.customColors]
                : status === 'focus'
                ? '#FF6B6B'
                : '#27AE60',
            }}
          />
          <div
            className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full blur-[96px] opacity-5"
            style={{ background: '#8B5CF6' }}
          />
        </>
      )}

      <DraggableWrapper
        componentId="statusBadge"
        position={componentPositions.statusBadge || { x: 50, y: 100 }}
        onPositionChange={(pos) => updateComponentPosition('statusBadge', pos)}
      >
        <StatusBadge />
      </DraggableWrapper>

      <DraggableWrapper
        componentId="timerCircle"
        position={componentPositions.timerCircle || { x: 50, y: 50 }}
        onPositionChange={(pos) => updateComponentPosition('timerCircle', pos)}
      >
        <TimerCircle
          progress={progress}
          timeDisplay={formatTime(timeLeft)}
          status={status}
        />
      </DraggableWrapper>

      <DraggableWrapper
        componentId="timerControls"
        position={componentPositions.timerControls || { x: 50, y: 70 }}
        onPositionChange={(pos) => updateComponentPosition('timerControls', pos)}
      >
        <TimerControls
          isRunning={isRunning}
          onToggle={toggleTimer}
          onResetTime={reset}
          onSkip={skipToNext}
        />
      </DraggableWrapper>

      <DraggableWrapper
        componentId="tagSelector"
        position={componentPositions.tagSelector || { x: 50, y: 80 }}
        onPositionChange={(pos) => updateComponentPosition('tagSelector', pos)}
      >
        <TagSelector />
      </DraggableWrapper>

      <DraggableWrapper
        componentId="pomodoroCounter"
        position={componentPositions.pomodoroCounter || { x: 50, y: 85 }}
        onPositionChange={(pos) => updateComponentPosition('pomodoroCounter', pos)}
      >
        <PomodoroCounter />
      </DraggableWrapper>

      <DraggableWrapper
        componentId="recordsButton"
        position={componentPositions.recordsButton || { x: 20, y: 20 }}
        onPositionChange={(pos) => updateComponentPosition('recordsButton', pos)}
      >
        <button
          onClick={handleOpenRecords}
          className="w-10 h-10 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 
                     flex items-center justify-center text-white/50 hover:text-white
                     hover:bg-white/10 hover:border-white/20 transition-all duration-200"
          aria-label="查看专注记录"
        >
          <BookOpen size={18} />
        </button>
      </DraggableWrapper>

      <DraggableWrapper
        componentId="settingsButton"
        position={componentPositions.settingsButton || { x: 90, y: 20 }}
        onPositionChange={(pos) => updateComponentPosition('settingsButton', pos)}
      >
        <button
          onClick={handleOpenSettings}
          className="w-10 h-10 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 
                     flex items-center justify-center text-white/50 hover:text-white
                     hover:bg-white/10 hover:border-white/20 transition-all duration-200"
          aria-label="打开设置"
        >
          <Settings size={18} />
        </button>
      </DraggableWrapper>

      <SettingsModal />
      <PomodoroRecords />
      <WallpaperSettings />
    </div>
  );
}