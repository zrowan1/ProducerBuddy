import type { ChordNote } from "@/data/types";

export default function ChordNotesPill({ chord, romanNumeral, quality }: ChordNote) {
  return (
    <div className="flex flex-col items-center gap-1 bg-surface-elevated border border-border rounded-lg px-3 py-2.5 min-w-[56px]">
      <span className="font-mono font-bold text-base text-text-primary leading-none">
        {chord}
      </span>
      <span className="font-mono text-xs text-text-muted leading-none">
        {romanNumeral}
      </span>
      <span className="text-xs text-text-muted leading-none capitalize hidden sm:block truncate max-w-[72px] text-center">
        {quality}
      </span>
    </div>
  );
}
