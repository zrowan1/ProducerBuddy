interface BpmMeterProps {
  bpmMin: number;
  bpmMax: number;
}

const SCALE_MIN = 40;
const SCALE_MAX = 200;

function toPercent(bpm: number) {
  return ((bpm - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;
}

export default function BpmMeter({ bpmMin, bpmMax }: BpmMeterProps) {
  const leftPct = toPercent(bpmMin);
  const widthPct = toPercent(bpmMax) - leftPct;

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs text-text-muted font-mono">
        <span>{SCALE_MIN}</span>
        <span>120</span>
        <span>{SCALE_MAX}</span>
      </div>
      <div className="relative h-4 bg-surface-elevated rounded-full overflow-hidden">
        {/* Tick marks */}
        {[80, 120, 160].map((tick) => (
          <div
            key={tick}
            className="absolute top-0 bottom-0 w-px bg-border"
            style={{ left: `${toPercent(tick)}%` }}
          />
        ))}
        {/* Range bar */}
        <div
          className="absolute top-1 bottom-1 bg-gradient-to-r from-accent-cyan to-accent-violet rounded-full"
          style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
        />
      </div>
    </div>
  );
}
