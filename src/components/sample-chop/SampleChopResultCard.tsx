"use client";

import { Lightbulb, Bookmark, BookmarkCheck } from "lucide-react";
import ResultCard from "@/components/ui/ResultCard";
import { useFavourites } from "@/lib/useFavourites";
import type { SampleChopEntry } from "@/data/types";

interface SampleChopResultCardProps {
  entry: SampleChopEntry;
}

export default function SampleChopResultCard({ entry }: SampleChopResultCardProps) {
  const { isFavourite, toggleFavourite } = useFavourites();
  const saved = isFavourite(entry.id, "sample-chop");

  return (
    <ResultCard>
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h3 className="text-lg font-bold text-text-primary">{entry.headline}</h3>
          <p className="text-sm text-text-secondary mt-1 leading-relaxed">{entry.intro}</p>
        </div>
        <button
          onClick={() => toggleFavourite(entry.id, "sample-chop", entry)}
          className="text-text-muted hover:text-accent-orange transition-colors flex-shrink-0 mt-0.5"
          aria-label={saved ? "Remove from favourites" : "Save to favourites"}
        >
          {saved ? <BookmarkCheck size={20} className="text-accent-orange" /> : <Bookmark size={20} />}
        </button>
      </div>

      {/* Tips */}
      <div className="space-y-4">
        {entry.tips.map((tip, i) => (
          <div key={i} className="space-y-2">
            <div className="flex gap-3">
              <span className="font-mono font-bold text-accent-orange text-sm flex-shrink-0 mt-0.5">
                {i + 1}.
              </span>
              <p className="text-text-primary text-sm leading-relaxed">{tip.tip}</p>
            </div>
            {tip.logicProNote && (
              <div className="ml-6 bg-orange-500/10 border border-orange-500/30 rounded-lg px-3 py-2">
                <p className="text-xs font-semibold text-orange-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Lightbulb size={10} /> Logic Pro
                </p>
                <p className="text-xs text-orange-200/80 leading-relaxed">{tip.logicProNote}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </ResultCard>
  );
}
