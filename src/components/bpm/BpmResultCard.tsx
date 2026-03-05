"use client";

import type { BpmEntry } from "@/data/types";
import ResultCard from "@/components/ui/ResultCard";
import BpmMeter from "./BpmMeter";
import { Disc3, Zap, Bookmark, BookmarkCheck } from "lucide-react";
import { useFavourites } from "@/lib/useFavourites";

interface BpmResultCardProps {
  data: BpmEntry;
}

export default function BpmResultCard({ data }: BpmResultCardProps) {
  const { isFavourite, toggleFavourite } = useFavourites();
  const saved = isFavourite(data.id, "bpm");

  return (
    <ResultCard>
      {/* BPM Range display */}
      <div className="mb-4">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-baseline gap-2">
            <span className="font-mono font-bold text-4xl text-accent-cyan">
              {data.bpmMin}
            </span>
            <span className="text-text-muted font-mono text-lg">—</span>
            <span className="font-mono font-bold text-4xl text-accent-cyan">
              {data.bpmMax}
            </span>
            <span className="text-text-secondary font-mono text-sm ml-1">BPM</span>
          </div>
          <button
            onClick={() => toggleFavourite(data.id, "bpm", data)}
            className="text-text-muted hover:text-accent-cyan transition-colors flex-shrink-0 mt-1"
            aria-label={saved ? "Remove from favourites" : "Save to favourites"}
          >
            {saved ? <BookmarkCheck size={18} className="text-accent-cyan" /> : <Bookmark size={18} />}
          </button>
        </div>
        <BpmMeter bpmMin={data.bpmMin} bpmMax={data.bpmMax} />
      </div>

      {/* Feel */}
      <p className="text-text-secondary text-sm leading-relaxed mb-3">
        {data.feel}
      </p>

      {/* Subgenre notes */}
      {data.subgenreNotes && (
        <p className="text-text-muted text-xs leading-relaxed mb-4 italic border-l-2 border-border pl-3">
          {data.subgenreNotes}
        </p>
      )}

      {/* Example tracks */}
      {data.exampleTracks.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-1.5 text-xs font-medium text-text-muted uppercase tracking-wide mb-2">
            <Disc3 className="w-3.5 h-3.5" />
            Example tracks
          </div>
          <div className="space-y-1">
            {data.exampleTracks.map((track, i) => (
              <div
                key={i}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-text-secondary">
                  {track.title} — {track.artist}
                </span>
                <span className="font-mono text-xs text-accent-cyan ml-4 shrink-0">
                  {track.bpm} BPM
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tempo tips */}
      {data.tempoTips.length > 0 && (
        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-text-muted uppercase tracking-wide mb-2">
            <Zap className="w-3.5 h-3.5" />
            Tempo tips
          </div>
          <ul className="space-y-2">
            {data.tempoTips.map((tip, i) => (
              <li key={i} className="flex gap-2 text-sm text-text-secondary">
                <span className="font-mono text-text-muted shrink-0 mt-0.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </ResultCard>
  );
}
