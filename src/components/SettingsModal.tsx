import { X, Volume2, VolumeX, Timer, ArrowRight } from 'lucide-react';
import { useTimerStore } from '../store/timerStore';
import { playClickSound } from '../utils/audio';

export function SettingsModal() {
  const { settings, updateSettings, toggleSettings, showSettings } = useTimerStore();

  if (!showSettings) return null;

  const handleClose = () => {
    playClickSound();
    toggleSettings(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md bg-[#1E1E3A] rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-xl font-medium text-white">设置</h2>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
          >
            <X size={16} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Duration settings */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Timer size={14} />
              <span>时间设置（分钟）</span>
            </div>

            {/* Focus duration */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white/70">专注时间</span>
                <span className="text-red-400 font-medium">{settings.focusDuration} min</span>
              </div>
              <input
                type="range"
                min="1"
                max="60"
                value={settings.focusDuration}
                onChange={(e) =>
                  updateSettings({ focusDuration: Number(e.target.value) })
                }
                className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer
                           [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 
                           [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full 
                           [&::-webkit-slider-thumb]:bg-red-400 [&::-webkit-slider-thumb]:shadow-lg"
              />
            </div>

            {/* Short break duration */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white/70">短休息</span>
                <span className="text-green-400 font-medium">{settings.shortBreakDuration} min</span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                value={settings.shortBreakDuration}
                onChange={(e) =>
                  updateSettings({ shortBreakDuration: Number(e.target.value) })
                }
                className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer
                           [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 
                           [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full 
                           [&::-webkit-slider-thumb]:bg-green-400 [&::-webkit-slider-thumb]:shadow-lg"
              />
            </div>

            {/* Long break duration */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white/70">长休息</span>
                <span className="text-emerald-400 font-medium">{settings.longBreakDuration} min</span>
              </div>
              <input
                type="range"
                min="1"
                max="45"
                value={settings.longBreakDuration}
                onChange={(e) =>
                  updateSettings({ longBreakDuration: Number(e.target.value) })
                }
                className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer
                           [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 
                           [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full 
                           [&::-webkit-slider-thumb]:bg-emerald-400 [&::-webkit-slider-thumb]:shadow-lg"
              />
            </div>
          </div>

          {/* Sound toggle */}
          <div className="flex items-center justify-between py-3 border-t border-white/10">
            <div className="flex items-center gap-2 text-white/70 text-sm">
              {settings.soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
              <span>提示音效</span>
            </div>
            <button
              onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
              className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                settings.soundEnabled ? 'bg-red-400' : 'bg-white/10'
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
                  settings.soundEnabled ? 'translate-x-5.5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {/* Auto next toggle */}
          <div className="flex items-center justify-between py-3 border-t border-white/10">
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <ArrowRight size={14} />
              <span>自动切换下一阶段</span>
            </div>
            <button
              onClick={() => updateSettings({ autoNext: !settings.autoNext })}
              className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                settings.autoNext ? 'bg-red-400' : 'bg-white/10'
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
                  settings.autoNext ? 'translate-x-5.5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
