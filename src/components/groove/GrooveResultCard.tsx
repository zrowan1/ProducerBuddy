"use client";

import { Disc3, Settings, Lightbulb, Bookmark, BookmarkCheck } from "lucide-react";
import ResultCard from "@/components/ui/ResultCard";
import { useFavourites } from "@/lib/useFavourites";
import type { GrooveEntry } from "@/data/types";

interface GrooveResultCardProps {
  entry: GrooveEntry;
}

export default function GrooveResultCard({ entry }: GrooveResultCardProps) {
  const { isFavourite, toggleFavourite } = useFavourites();
  const saved = isFavourite(entry.id, "groove");

  return (
    <ResultCard>
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-text-primary">{entry.headline}</h3>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-text-muted">Quantize</span>
              <span className="px-2 py-0.5 bg-accent-fuchsia/20 text-fuchsia-300 border border-accent-fuchsia/30 rounded-md font-mono text-sm font-bold">
                {entry.quantizeNote}
              </span>
            </div>
            {entry.swingPercentage && (
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-text-muted">Swing</span>
                <span className="px-2 py-0.5 bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-500/30 rounded-md font-mono text-sm font-semibold">
                  {entry.swingPercentage}
                </span>
              </div>
            )}
          </div>
        </div>
        <button
          onClick={() => toggleFavourite(entry.id, "groove", entry)}
          className="text-text-muted hover:text-accent-fuchsia transition-colors flex-shrink-0 mt-0.5"
          aria-label={saved ? "Remove from favourites" : "Save to favourites"}
        >
          {saved ? <BookmarkCheck size={20} className="text-accent-fuchsia" /> : <Bookmark size={20} />}
        </button>
      </div>

      {/* Description */}
      <p className="text-text-secondary text-sm leading-relaxed mb-5">{entry.description}</p>

      {/* Logic Pro Settings */}
      <div className="bg-fuchsia-500/10 border border-fuchsia-500/30 rounded-lg p-4 mb-5">
        <p className="text-xs font-semibold text-fuchsia-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <Settings size={12} /> Logic Pro Steps
        </p>
        <ol className="space-y-2">
          {entry.logicProSettings.map((step, i) => (
            <li key={i} className="flex gap-2 text-sm text-fuchsia-200/80">
              <span className="text-fuchsia-500 font-mono font-bold flex-shrink-0 w-4">{i + 1}.</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Example Tracks */}
      {entry.exampleTracks.length > 0 && (
        <div className="mb-5">
          <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Disc3 size={12} /> Example Tracks
          </p>
          <ul className="space-y-1">
            {entry.exampleTracks.map((track, i) => (
              <li key={i} className="text-sm text-text-secondary">
                <span className="text-text-primary font-medium">{track.title}</span>
                {" — "}{track.artist}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Tips */}
      {entry.tips.length > 0 && (
        <div className="border-t border-border pt-4">
          <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <Lightbulb size={12} /> Production Tips
          </p>
          <ul className="space-y-2">
            {entry.tips.map((tip, i) => (
              <li key={i} className="flex gap-2 text-sm text-text-secondary">
                <span className="text-text-muted flex-shrink-0">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </ResultCard>
  );
}
