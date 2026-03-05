import type { SoundDesignTip } from "@/data/types";
import { Cpu } from "lucide-react";

interface TipItemProps {
  tip: SoundDesignTip;
  index: number;
}

export default function TipItem({ tip, index }: TipItemProps) {
  return (
    <li className="flex gap-3">
      <span className="font-mono text-sm text-text-muted shrink-0 mt-0.5 w-6 text-right">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="flex-1 space-y-2">
        <p className="text-sm text-text-secondary leading-relaxed">{tip.tip}</p>
        {tip.logicProNote && (
          <div className="flex gap-2.5 bg-amber-500/10 border border-amber-500/25 rounded-md px-3 py-2.5">
            <Cpu className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-300/90 leading-relaxed">
              <span className="font-semibold text-amber-300">Logic Pro: </span>
              {tip.logicProNote}
            </p>
          </div>
        )}
      </div>
    </li>
  );
}
