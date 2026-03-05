import type { ChordProgression } from "@/data/types";
import ResultCard from "@/components/ui/ResultCard";
import ChordNotesPill from "./ChordNotesPill";
import { Music, Lightbulb } from "lucide-react";

interface ChordResultCardProps {
  data: ChordProgression;
}

export default function ChordResultCard({ data }: ChordResultCardProps) {
  return (
    <ResultCard>
      <div className="flex items-start justify-between gap-2 mb-4">
        <div>
          <h3 className="font-bold text-text-primary text-base">
            Key of {data.key}
          </h3>
          <p className="text-text-muted text-xs mt-0.5 capitalize">
            {data.moods.join(" · ")}
          </p>
        </div>
        <span className="shrink-0 text-xs font-mono text-text-muted bg-surface-elevated px-2 py-1 rounded border border-border">
          {data.progression.length} chords
        </span>
      </div>

      {/* Chord Pills */}
      <div className="flex flex-wrap gap-2 mb-4">
        {data.progression.map((note, i) => (
          <ChordNotesPill key={i} {...note} />
        ))}
      </div>

      {/* Description */}
      <p className="text-text-secondary text-sm leading-relaxed mb-4">
        {data.description}
      </p>

      {/* Example Songs */}
      {data.exampleSongs.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-1.5 text-xs font-medium text-text-muted uppercase tracking-wide mb-2">
            <Music className="w-3.5 h-3.5" />
            Example tracks
          </div>
          <div className="flex flex-wrap gap-2">
            {data.exampleSongs.map((song, i) => (
              <span
                key={i}
                className="text-xs text-text-secondary bg-surface-elevated border border-border px-2.5 py-1 rounded-full"
              >
                {song.title} — {song.artist}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Production Notes */}
      {data.productionNotes && (
        <div className="flex gap-3 bg-accent-violet/10 border border-accent-violet/20 rounded-lg px-4 py-3">
          <Lightbulb className="w-4 h-4 text-accent-violet shrink-0 mt-0.5" />
          <p className="text-sm text-text-secondary leading-relaxed">
            <span className="font-medium text-accent-violet">Production tip: </span>
            {data.productionNotes}
          </p>
        </div>
      )}
    </ResultCard>
  );
}
