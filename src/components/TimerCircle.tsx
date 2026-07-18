import { useTimerStore } from '../store/timerStore';

interface TimerCircleProps {
  progress: number;
  timeDisplay: string;
  status: string;
}

const DEFAULT_COLORS = {
  focus: {
    primary: '#FF6B6B',
    secondary: '#C0392B',
    glow: 'rgba(255, 107, 107, 0.3)',
  },
  shortBreak: {
    primary: '#27AE60',
    secondary: '#1E8449',
    glow: 'rgba(39, 174, 96, 0.3)',
  },
  longBreak: {
    primary: '#1ABC9C',
    secondary: '#16A085',
    glow: 'rgba(26, 188, 156, 0.3)',
  },
};

export function TimerCircle({ progress, timeDisplay, status }: TimerCircleProps) {
  const { settings } = useTimerStore();
  
  const statusKey = status as keyof typeof DEFAULT_COLORS;
  const defaultColors = DEFAULT_COLORS[statusKey];
  
  const colors = settings.useCustomColors
    ? {
        primary: settings.customColors[`${status}Primary` as keyof typeof settings.customColors],
        secondary: settings.customColors[`${status}Secondary` as keyof typeof settings.customColors],
        glow: `${settings.customColors[`${status}Primary` as keyof typeof settings.customColors]}30`,
      }
    : defaultColors;
  
  const radius = 120;
  const strokeWidth = 8;
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - progress * circumference;

  return (
    <div className="relative flex items-center justify-center">
      {/* Glow effect */}
      <div
        className="absolute rounded-full blur-3xl opacity-20"
        style={{
          width: radius * 2.5,
          height: radius * 2.5,
          background: colors.glow,
        }}
      />

      {/* SVG Timer */}
      <svg
        width={radius * 2}
        height={radius * 2}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          fill="transparent"
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <circle
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          fill="transparent"
          stroke="url(#gradient)"
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-linear"
        />
        {/* Gradient definition */}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors.primary} />
            <stop offset="100%" stopColor={colors.secondary} />
          </linearGradient>
        </defs>
      </svg>

      {/* Center content */}
      <div className="absolute flex flex-col items-center justify-center">
        <span
          className="text-6xl font-light tracking-wider"
          style={{
            fontFamily: "'Space Grotesk', monospace",
            color: '#FFFFFF',
          }}
        >
          {timeDisplay}
        </span>
      </div>
    </div>
  );
}
