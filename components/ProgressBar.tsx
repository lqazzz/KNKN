'use client';

interface ProgressBarProps {
  current: number; // 0-100
  stages: Array<{ label: string; value: number }>;
}

export function ProgressBar({ current, stages }: ProgressBarProps) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between text-sm">
        <span className="text-foreground font-medium">Application Progress</span>
        <span className="text-foreground/70">{current}%</span>
      </div>
      <div className="w-full bg-input rounded-full h-2 overflow-hidden">
        <div
          className="bg-gradient-to-r from-primary to-accent h-full transition-all duration-500"
          style={{ width: `${current}%` }}
        />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stages.map((stage) => (
          <div key={stage.label} className="text-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 text-sm font-medium ${
                stage.value <= current
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-input text-foreground/50'
              }`}
            >
              {stage.value === 25 ? '1' : stage.value === 50 ? '2' : stage.value === 75 ? '3' : '4'}
            </div>
            <p className="text-xs text-foreground/70">{stage.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
