"use client";

import { Music, Lightbulb, Disc3, Bookmark, BookmarkCheck } from "lucide-react";
import ResultCard from "@/components/ui/ResultCard";
import { useFavourites } from "@/lib/useFavourites";
import type { ScaleResult } from "@/data/types";

interface ScaleResultCardProps {
  result: ScaleResult;
}

const QUALITY_COLOURS: Record<string, string> = {
  major: "bg-accent-emerald/15 text-emerald-300 border border-accent-emerald/30",
  minor: "bg-violet-500/15 text-violet-300 border border-violet-500/30",
  diminished: "bg-red-500/15 text-red-300 border border-red-500/30",
  augmented: "bg-amber-500/15 text-amber-300 border border-amber-500/30",
};

export default function ScaleResultCard({ result }: ScaleResultCardProps) {
  const { isFavourite, toggleFavourite } = useFavourites();
  const favId = `scale-${result.root}-${result.template.scaleType}`;
  const saved = isFavourite(favId, "scale");

  return (
    <ResultCard>
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <h3 className="text-xl font-bold text-text-primary font-mono">
            {result.root} {result.template.displayName}
          </h3>
          {result.relativeKey && (
            <p className="text-sm text-text-muted mt-0.5">
              Relative key: <span className="text-text-secondary">{result.relativeKey}</span>
            </p>
          )}
        </div>
        <button
          onClick={() => toggleFavourite(favId, "scale", result)}
          className="text-text-muted hover:text-accent-emerald transition-colors flex-shrink-0 mt-0.5"
          aria-label={saved ? "Remove from favourites" : "Save to favourites"}
        >
          {saved ? <BookmarkCheck size={20} className="text-accent-emerald" /> : <Bookmark size={20} />}
        </button>
      </div>

      {/* Scale Notes */}
      <div className="mb-5">
        <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
          Scale Notes
        </p>
        <div className="flex flex-wrap gap-2">
          {result.notes.map((note, i) => (
            <span
              key={i}
              className={`px-3 py-1.5 rounded-lg text-sm font-mono font-semibold ${
                i === 0
                  ? "bg-accent-emerald/20 text-emerald-200 border border-accent-emerald/40"
                  : "bg-surface-elevated text-text-primary border border-border"
              }`}
            >
              {note}
              {i === 0 && <span className="ml-1 text-xs text-accent-emerald opacity-75">root</span>}
            </span>
          ))}
        </div>
      </div>

      {/* Diatonic Chords */}
      {result.diatonicChords.length > 0 && (
        <div className="mb-5">
          <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
            Diatonic Chords
          </p>
          <div className="flex flex-wrap gap-2">
            {result.diatonicChords.map((dc, i) => (
              <div key={i} className="flex flex-col items-center gap-0.5">
                <span className="text-xs text-text-muted font-mono">{dc.numeral}</span>
                <span
                  className={`px-2.5 py-1 rounded-lg text-sm font-mono font-semibold ${
                    QUALITY_COLOURS[dc.quality] ?? "bg-surface-elevated text-text-primary border border-border"
                  }`}
                >
                  {dc.chord}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mood */}
      <p className="text-text-secondary text-sm leading-relaxed mb-5">{result.template.mood}</p>

      {/* Genre Suggestions */}
      {result.template.genreSuggestions.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-5">
          {result.template.genreSuggestions.map((g) => (
            <span
              key={g}
              className="px-2 py-0.5 rounded-md text-xs bg-surface-elevated text-text-secondary border border-border"
            >
              {g}
            </span>
          ))}
        </div>
      )}

      {/* Example Tracks */}
      {result.template.exampleTracks.length > 0 && (
        <div className="mb-5">
          <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Disc3 size={12} /> Example Tracks
          </p>
          <ul className="space-y-1">
            {result.template.exampleTracks.map((track, i) => (
              <li key={i} className="text-sm text-text-secondary">
                <span className="text-text-primary font-medium">{track.title}</span>
                {" — "}{track.artist}
                <span className="text-text-muted ml-2">({track.key})</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Production Tips */}
      {result.template.productionTips.length > 0 && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4">
          <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <Lightbulb size={12} /> Production Tips
          </p>
          <ul className="space-y-2">
            {result.template.productionTips.map((tip, i) => (
              <li key={i} className="flex gap-2 text-sm text-emerald-200/80">
                <span className="text-emerald-500 font-mono font-bold flex-shrink-0">{i + 1}.</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Pentatonic/Blues note about no diatonic chords */}
      {result.diatonicChords.length === 0 && (
        <div className="mt-3 p-3 rounded-lg bg-surface-elevated border border-border">
          <p className="text-xs text-text-muted flex items-center gap-1.5">
            <Music size={12} />
            Pentatonic and blues scales don&apos;t have strict diatonic chord sets — use these notes
            melodically over any chord progression in the matching key.
          </p>
        </div>
      )}
    </ResultCard>
  );
}
