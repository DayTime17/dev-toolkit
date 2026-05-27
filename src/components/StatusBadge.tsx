import { useTimerStore } from '../store/timerStore';

const STATUS_CONFIG = {
  focus: {
    label: '专注中',
    emoji: '🎯',
    color: 'text-red-400',
    bg: 'bg-red-400/10',
    border: 'border-red-400/20',
  },
  shortBreak: {
    label: '短休息',
    emoji: '☕',
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    border: 'border-green-400/20',
  },
  longBreak: {
    label: '长休息',
    emoji: '🌿',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
    border: 'border-emerald-400/20',
  },
};

export function StatusBadge() {
  const { status } = useTimerStore();
  const config = STATUS_CONFIG[status];

  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${config.bg} ${config.border} border`}
    >
      <span className="text-lg">{config.emoji}</span>
      <span className={`text-sm font-medium ${config.color}`}>{config.label}</span>
    </div>
  );
}
