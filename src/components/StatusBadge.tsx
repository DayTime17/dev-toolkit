import { useTimerStore } from '../store/timerStore';

const STATUS_CONFIG = {
  focus: {
    label: '专注中',
    emoji: '🎯',
    color: '#FF6B6B',
    borderColor: 'rgba(255, 107, 107, 0.3)',
    glowColor: 'rgba(255, 107, 107, 0.3)',
  },
  shortBreak: {
    label: '短休息',
    emoji: '☕',
    color: '#27AE60',
    borderColor: 'rgba(39, 174, 96, 0.3)',
    glowColor: 'rgba(39, 174, 96, 0.3)',
  },
  longBreak: {
    label: '长休息',
    emoji: '🌿',
    color: '#1ABC9C',
    borderColor: 'rgba(26, 188, 156, 0.3)',
    glowColor: 'rgba(26, 188, 156, 0.3)',
  },
};

export function StatusBadge() {
  const { status, isRunning } = useTimerStore();
  const config = STATUS_CONFIG[status];

  return (
    <div 
      className={`group relative inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full
                  bg-white/5 backdrop-blur-xl transition-all duration-300 hover:bg-white/10`}
      style={{
        borderColor: config.borderColor,
        boxShadow: isRunning ? `0 0 16px ${config.glowColor}` : 'none',
      }}
    >
      <span 
        className={`text-lg ${isRunning ? 'animate-float' : ''}`}
        style={{ animationDelay: '0.5s' }}
      >
        {config.emoji}
      </span>
      <span className="text-sm font-medium text-white/90 tracking-wide">{config.label}</span>
      {isRunning && (
        <div 
          className="w-2 h-2 rounded-full animate-pulse"
          style={{ 
            backgroundColor: config.color,
            boxShadow: `0 0 8px ${config.glowColor}`,
          }}
        />
      )}
    </div>
  );
}
