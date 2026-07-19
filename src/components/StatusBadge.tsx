import { useTimerStore } from '../store/timerStore';

const STATUS_CONFIG = {
  focus: {
    label: '专注中',
    emoji: '🎯',
    color: '#FF7B7B',
    borderColor: 'rgba(255, 123, 123, 0.25)',
    glowColor: 'rgba(255, 123, 123, 0.3)',
  },
  shortBreak: {
    label: '短休息',
    emoji: '☕',
    color: '#34D399',
    borderColor: 'rgba(52, 211, 153, 0.25)',
    glowColor: 'rgba(52, 211, 153, 0.3)',
  },
  longBreak: {
    label: '长休息',
    emoji: '🌿',
    color: '#2DD4BF',
    borderColor: 'rgba(45, 212, 191, 0.25)',
    glowColor: 'rgba(45, 212, 191, 0.3)',
  },
};

export function StatusBadge() {
  const { status, isRunning } = useTimerStore();
  const config = STATUS_CONFIG[status];

  return (
    <div 
      className={`group relative inline-flex items-center gap-3 px-6 py-3 rounded-full
                  bg-white/5 backdrop-blur-xl transition-all duration-300 hover:bg-white/10
                  ${isRunning ? 'shadow-lg' : ''}`}
      style={{
        border: `1px solid ${config.borderColor}`,
        boxShadow: isRunning 
          ? `0 0 20px ${config.glowColor}, inset 0 1px 0 rgba(255,255,255,0.05)` 
          : 'none',
      }}
    >
      <div 
        className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
        style={{
          background: `linear-gradient(135deg, ${config.color}10 0%, transparent 100%)`,
        }}
      />
      
      <span 
        className={`text-xl relative z-10 ${isRunning ? 'animate-float-gentle' : ''}`}
        style={{ animationDelay: '0.5s' }}
      >
        {config.emoji}
      </span>
      
      <span className="text-sm font-medium text-white/90 tracking-wide relative z-10">
        {config.label}
      </span>
      
      {isRunning && (
        <div className="relative z-10">
          <div 
            className="w-2.5 h-2.5 rounded-full animate-pulse"
            style={{ 
              backgroundColor: config.color,
              boxShadow: `0 0 10px ${config.glowColor}`,
            }}
          />
          <div 
            className="absolute inset-0 rounded-full animate-ping"
            style={{ 
              backgroundColor: config.color,
              opacity: 0.3,
            }}
          />
        </div>
      )}
      
      <div 
        className={`absolute -inset-px rounded-full opacity-0 group-hover:opacity-50 transition-opacity duration-300 blur-sm`}
        style={{
          background: `linear-gradient(135deg, ${config.color}20 0%, transparent 50%, ${config.color}10 100%)`,
        }}
      />
    </div>
  );
}