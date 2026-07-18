import { useTimerStore } from '../store/timerStore';

interface TimerCircleProps {
  progress: number;
  timeDisplay: string;
  status: string;
}

const DEFAULT_COLORS = {
  focus: {
    primary: '#FF6B6B',
    secondary: '#FF8E8E',
    glow: 'rgba(255, 107, 107, 0.4)',
    gradient: ['#FF6B6B', '#FF8E8E', '#FFA0A0'],
  },
  shortBreak: {
    primary: '#27AE60',
    secondary: '#58D68D',
    glow: 'rgba(39, 174, 96, 0.4)',
    gradient: ['#27AE60', '#58D68D', '#82E0AA'],
  },
  longBreak: {
    primary: '#1ABC9C',
    secondary: '#48C9B0',
    glow: 'rgba(26, 188, 156, 0.4)',
    gradient: ['#1ABC9C', '#48C9B0', '#76D7C4'],
  },
};

export function TimerCircle({ progress, timeDisplay, status }: TimerCircleProps) {
  const { settings, isRunning } = useTimerStore();
  
  const statusKey = status as keyof typeof DEFAULT_COLORS;
  const defaultColors = DEFAULT_COLORS[statusKey];
  
  const colors = settings.useCustomColors
    ? {
        primary: settings.customColors[`${status}Primary` as keyof typeof settings.customColors],
        secondary: settings.customColors[`${status}Secondary` as keyof typeof settings.customColors],
        glow: `${settings.customColors[`${status}Primary` as keyof typeof settings.customColors]}40`,
        gradient: [
          settings.customColors[`${status}Primary` as keyof typeof settings.customColors],
          settings.customColors[`${status}Secondary` as keyof typeof settings.customColors],
          settings.customColors[`${status}Primary` as keyof typeof settings.customColors],
        ],
      }
    : defaultColors;
  
  const radius = 130;
  const strokeWidth = 6;
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - progress * circumference;

  return (
    <div className="relative flex items-center justify-center">
      <div
        className={`absolute rounded-full blur-3xl ${isRunning ? 'animate-pulse-glow' : ''}`}
        style={{
          width: radius * 2.8,
          height: radius * 2.8,
          background: colors.glow,
        }}
      />

      <div
        className={`absolute rounded-full blur-2xl ${isRunning ? 'animate-pulse-soft' : ''}`}
        style={{
          width: radius * 2,
          height: radius * 2,
          background: `${colors.primary}20`,
        }}
      />

      <svg
        width={radius * 2}
        height={radius * 2}
        className="transform -rotate-90"
      >
        <defs>
          <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors.gradient[0]} />
            <stop offset="50%" stopColor={colors.gradient[1]} />
            <stop offset="100%" stopColor={colors.gradient[2]} />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <circle
          cx={radius}
          cy={radius}
          r={normalizedRadius + 4}
          fill="transparent"
          stroke="rgba(255, 255, 255, 0.03)"
          strokeWidth={strokeWidth + 4}
        />

        <circle
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          fill="transparent"
          stroke="rgba(255, 255, 255, 0.06)"
          strokeWidth={strokeWidth}
        />

        <circle
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          fill="transparent"
          stroke="url(#timerGradient)"
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          filter="url(#glow)"
          className="transition-all duration-1000 ease-linear"
          style={{
            transformOrigin: 'center',
          }}
        />
      </svg>

      <div className="absolute flex flex-col items-center justify-center">
        <span
          className="text-7xl font-light tracking-wider"
          style={{
            fontFamily: "'Space Grotesk', monospace",
            color: '#FFFFFF',
            textShadow: '0 0 40px rgba(255, 255, 255, 0.1)',
          }}
        >
          {timeDisplay}
        </span>
        <span
          className="text-sm text-white/40 mt-2 tracking-widest uppercase"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {status === 'focus' ? '专注时间' : status === 'shortBreak' ? '短休息' : '长休息'}
        </span>
      </div>
    </div>
  );
}
