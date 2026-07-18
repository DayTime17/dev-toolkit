import { useState, useRef } from 'react';
import { X, Image, Check, RefreshCw } from 'lucide-react';
import { useTimerStore, DEFAULT_WALLPAPERS } from '../store/timerStore';
import { playClickSound } from '../utils/audio';
import { DraggablePanel } from './DraggablePanel';

export function WallpaperSettings() {
  const { settings, updateSettings, toggleWallpaperSettings, showWallpaperSettings, componentPositions, updateComponentPosition, activeModal, setActiveModal } = useTimerStore();
  const [selectedWallpaper, setSelectedWallpaper] = useState<string | null>(null);
  const [previewWallpaper, setPreviewWallpaper] = useState<string | null>(null);
  const [isPreviewing, setIsPreviewing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const position = componentPositions.wallpaperModal || { x: 50, y: 50, width: 500 };

  if (!showWallpaperSettings) return null;

  const handleClose = () => {
    playClickSound();
    toggleWallpaperSettings(false);
    setIsPreviewing(false);
    setPreviewWallpaper(null);
  };

  const handleSelectWallpaper = (url: string) => {
    playClickSound();
    setSelectedWallpaper(url);
    updateSettings({
      useCustomWallpaper: true,
      selectedWallpaper: url,
      customWallpaper: '',
    });
  };

  const handleCustomUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setSelectedWallpaper(result);
        updateSettings({
          useCustomWallpaper: true,
          customWallpaper: result,
          selectedWallpaper: '',
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePreview = (url: string) => {
    playClickSound();
    setPreviewWallpaper(url);
    setIsPreviewing(true);
  };

  const handleApplyPreview = () => {
    playClickSound();
    if (previewWallpaper) {
      setSelectedWallpaper(previewWallpaper);
      updateSettings({
        useCustomWallpaper: true,
        selectedWallpaper: previewWallpaper,
        customWallpaper: '',
      });
    }
    setIsPreviewing(false);
    setPreviewWallpaper(null);
  };

  const handleRemoveWallpaper = () => {
    playClickSound();
    updateSettings({
      useCustomWallpaper: false,
      customWallpaper: '',
      selectedWallpaper: '',
    });
    setSelectedWallpaper(null);
  };

  const getCurrentWallpaper = () => {
    if (settings.useCustomWallpaper) {
      return settings.customWallpaper || settings.selectedWallpaper;
    }
    return null;
  };

  const header = (
    <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#1E1E3A]">
      <h2 className="text-xl font-medium text-white">壁纸设置</h2>
      <button
        onClick={handleClose}
        className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
      >
        <X size={16} />
      </button>
    </div>
  );

  return (
    <>
      <DraggablePanel
        componentId="wallpaperModal"
        position={position}
        onPositionChange={(pos) => updateComponentPosition('wallpaperModal', pos)}
        header={header}
        draggable={true}
        resizable={true}
        minWidth={320}
        minHeight={400}
        isModal={true}
        onClose={handleClose}
        className="bg-[#1E1E3A] rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
        isActive={activeModal === 'wallpaper'}
        onActivate={() => setActiveModal('wallpaper')}
      >
        <div className="p-6 space-y-6 overflow-y-auto" style={{ maxHeight: 'calc(95vh - 80px)' }}>
          {getCurrentWallpaper() && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/70">当前壁纸</span>
                <button
                  onClick={handleRemoveWallpaper}
                  className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 transition-colors"
                >
                  <RefreshCw size={12} />
                  <span>移除</span>
                </button>
              </div>
              <div className="relative w-full h-40 rounded-xl overflow-hidden border border-white/10">
                <img
                  src={getCurrentWallpaper()}
                  alt="Current wallpaper"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
            </div>
          )}

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Image size={14} />
              <span>默认壁纸库</span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {DEFAULT_WALLPAPERS.map((url, index) => (
                <div
                  key={index}
                  className="relative group"
                >
                  <div
                    className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      selectedWallpaper === url
                        ? 'border-red-400 shadow-lg shadow-red-500/20'
                        : 'border-white/10 hover:border-white/30'
                    }`}
                    onClick={() => handleSelectWallpaper(url)}
                  >
                    <img
                      src={url}
                      alt={`Wallpaper ${index + 1}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
                    {selectedWallpaper === url && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-6 h-6 rounded-full bg-red-400 flex items-center justify-center">
                          <Check size={14} className="text-white" />
                        </div>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => handlePreview(url)}
                    className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:bg-white/30 transition-all text-xs"
                  >
                    👁
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-2 border-t border-white/10">
            <span className="text-sm text-white/60">自定义壁纸</span>
            <label className="flex items-center justify-center gap-2 w-full h-20 rounded-xl border-2 border-dashed border-white/20 hover:border-white/40 cursor-pointer transition-colors bg-white/5">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleCustomUpload}
                className="hidden"
              />
              <Image size={20} className="text-white/40" />
              <span className="text-sm text-white/60">从相册选择图片</span>
            </label>
            <p className="text-xs text-white/40 text-center">
              支持 JPG、PNG、GIF 等常见图片格式
            </p>
          </div>
        </div>
      </DraggablePanel>

      {isPreviewing && previewWallpaper && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={() => setIsPreviewing(false)}
        >
          <div className="relative max-w-2xl max-h-[80vh]" onClick={(e) => e.stopPropagation()}>
            <img
              src={previewWallpaper}
              alt="Preview"
              className="w-full h-auto max-h-[70vh] rounded-xl object-contain shadow-2xl"
            />
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-4">
              <button
                onClick={() => setIsPreviewing(false)}
                className="px-4 py-2 rounded-lg bg-white/10 text-white/70 hover:text-white hover:bg-white/20 transition-all text-sm"
              >
                关闭预览
              </button>
              <button
                onClick={handleApplyPreview}
                className="px-4 py-2 rounded-lg bg-red-400 text-white hover:bg-red-500 transition-all text-sm"
              >
                应用此壁纸
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}