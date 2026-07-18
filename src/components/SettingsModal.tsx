import { X, Volume2, VolumeX, Timer, ArrowRight, Palette, Image, RotateCcw } from 'lucide-react';
import { useTimerStore, TimerColors } from '../store/timerStore';
import { playClickSound } from '../utils/audio';
import { DraggablePanel } from './DraggablePanel';

const COLOR_LABELS: Record<keyof TimerColors, { label: string; status: string }> = {
  focusPrimary: { label: '专注主色', status: 'focus' },
  focusSecondary: { label: '专注辅色', status: 'focus' },
  shortBreakPrimary: { label: '短休主色', status: 'shortBreak' },
  shortBreakSecondary: { label: '短休辅色', status: 'shortBreak' },
  longBreakPrimary: { label: '长休主色', status: 'longBreak' },
  longBreakSecondary: { label: '长休辅色', status: 'longBreak' },
};

export function SettingsModal() {
  const { 
    settings, 
    updateSettings, 
    toggleSettings, 
    showSettings, 
    toggleWallpaperSettings,
    componentPositions,
    updateComponentPosition,
    resetComponentPositions,
    activeModal,
    setActiveModal,
  } = useTimerStore();

  if (!showSettings) return null;

  const position = componentPositions.settingsModal || { x: 50, y: 50, width: 500 };

  const handleClose = () => {
    playClickSound();
    toggleSettings(false);
  };

  const handleColorChange = (key: keyof TimerColors, value: string) => {
    updateSettings({
      customColors: { ...settings.customColors, [key]: value },
    });
  };

  const header = (
    <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#16162A]">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-400 to-red-500 flex items-center justify-center">
          <Palette size={16} className="text-white" />
        </div>
        <h2 className="text-lg font-medium text-white">设置</h2>
      </div>
      <button
        onClick={handleClose}
        className="group w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all duration-200"
      >
        <X size={16} />
      </button>
    </div>
  );

  return (
    <DraggablePanel
      componentId="settingsModal"
      position={position}
      onPositionChange={(pos) => updateComponentPosition('settingsModal', pos)}
      header={header}
      draggable={true}
      resizable={true}
      minWidth={320}
      minHeight={400}
      isModal={true}
      onClose={handleClose}
      className="bg-[#16162A] rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
      isActive={activeModal === 'settings'}
      onActivate={() => setActiveModal('settings')}
    >
      <div className="p-6 space-y-6 overflow-y-auto" style={{ maxHeight: 'calc(95vh - 80px)' }}>
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <Timer size={14} />
            <span>时间设置（分钟）</span>
          </div>

          <div className="space-y-3">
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
              className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #FF6B6B 0%, #FF6B6B ${(settings.focusDuration / 60) * 100}%, rgba(255,255,255,0.1) ${(settings.focusDuration / 60) * 100}%, rgba(255,255,255,0.1) 100%)`,
              }}
            />
          </div>

          <div className="space-y-3">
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
              className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #27AE60 0%, #27AE60 ${(settings.shortBreakDuration / 30) * 100}%, rgba(255,255,255,0.1) ${(settings.shortBreakDuration / 30) * 100}%, rgba(255,255,255,0.1) 100%)`,
              }}
            />
          </div>

          <div className="space-y-3">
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
              className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #1ABC9C 0%, #1ABC9C ${(settings.longBreakDuration / 45) * 100}%, rgba(255,255,255,0.1) ${(settings.longBreakDuration / 45) * 100}%, rgba(255,255,255,0.1) 100%)`,
              }}
            />
          </div>
        </div>

        <div className="space-y-4 pt-2 border-t border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Palette size={14} />
              <span>自定义颜色</span>
            </div>
            <button
              onClick={() =>
                updateSettings({ useCustomColors: !settings.useCustomColors })
              }
              className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
                settings.useCustomColors ? 'bg-gradient-to-r from-red-400 to-purple-500' : 'bg-white/10'
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300 ${
                  settings.useCustomColors ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {settings.useCustomColors && (
            <div className="grid grid-cols-2 gap-3 animate-fade-in-up">
              {(Object.keys(COLOR_LABELS) as (keyof TimerColors)[]).map((key) => (
                <div
                  key={key}
                  className="space-y-1.5"
                >
                  <label className="text-xs text-white/60">
                    {COLOR_LABELS[key].label}
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={settings.customColors[key]}
                      onChange={(e) => handleColorChange(key, e.target.value)}
                      className="w-8 h-8 rounded-lg cursor-pointer border border-white/10 bg-transparent"
                    />
                    <input
                      type="text"
                      value={settings.customColors[key]}
                      onChange={(e) => handleColorChange(key, e.target.value)}
                      className="flex-1 px-3 py-1.5 text-xs bg-white/5 border border-white/10 rounded-lg text-white/70 focus:outline-none focus:border-white/30 transition-all"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between py-3 border-t border-white/10">
          <div className="flex items-center gap-2 text-white/70 text-sm">
            {settings.soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span>提示音效</span>
          </div>
          <button
            onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
            className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
              settings.soundEnabled ? 'bg-gradient-to-r from-red-400 to-purple-500' : 'bg-white/10'
            }`}
          >
            <div
              className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300 ${
                settings.soundEnabled ? 'translate-x-6' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between py-3 border-t border-white/10">
          <div className="flex items-center gap-2 text-white/70 text-sm">
            <ArrowRight size={14} />
            <span>自动切换下一阶段</span>
          </div>
          <button
            onClick={() => updateSettings({ autoNext: !settings.autoNext })}
            className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
              settings.autoNext ? 'bg-gradient-to-r from-red-400 to-purple-500' : 'bg-white/10'
            }`}
          >
            <div
              className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300 ${
                settings.autoNext ? 'translate-x-6' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>

        <button
          onClick={() => {
            playClickSound();
            toggleWallpaperSettings(true);
          }}
          className="w-full flex items-center justify-between py-3 border-t border-white/10 hover:bg-white/5 transition-all duration-200 group"
        >
          <div className="flex items-center gap-2 text-white/70 text-sm">
            <Image size={14} />
            <span>自定义壁纸</span>
          </div>
          <span className="text-white/30 group-hover:text-white/50 transition-colors text-sm">→</span>
        </button>

        <button
          onClick={() => {
            playClickSound();
            resetComponentPositions();
          }}
          className="w-full flex items-center justify-between py-3 border-t border-white/10 hover:bg-white/5 transition-all duration-200 group"
        >
          <div className="flex items-center gap-2 text-white/70 text-sm">
            <RotateCcw size={14} />
            <span>重置组件位置</span>
          </div>
          <span className="text-white/30 group-hover:text-white/50 transition-colors text-sm">→</span>
        </button>
      </div>
    </DraggablePanel>
  );
}
