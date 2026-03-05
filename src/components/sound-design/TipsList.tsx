"use client";

import type { SoundDesignEntry } from "@/data/types";
import ResultCard from "@/components/ui/ResultCard";
import TipItem from "./TipItem";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { useFavourites } from "@/lib/useFavourites";

interface TipsListProps {
  data: SoundDesignEntry;
}

export default function TipsList({ data }: TipsListProps) {
  const { isFavourite, toggleFavourite } = useFavourites();
  const saved = isFavourite(data.id, "sound-design");

  return (
    <ResultCard>
      <div className="flex items-start justify-between gap-3 mb-1">
        <h3 className="font-bold text-text-primary text-base">{data.headline}</h3>
        <button
          onClick={() => toggleFavourite(data.id, "sound-design", data)}
          className="text-text-muted hover:text-accent-amber transition-colors flex-shrink-0 mt-0.5"
          aria-label={saved ? "Remove from favourites" : "Save to favourites"}
        >
          {saved ? <BookmarkCheck size={18} className="text-accent-amber" /> : <Bookmark size={18} />}
        </button>
      </div>
      <p className="text-text-secondary text-sm leading-relaxed mb-5">
        {data.intro}
      </p>
      <ol className="space-y-4">
        {data.tips.map((tip, i) => (
          <TipItem key={i} tip={tip} index={i} />
        ))}
      </ol>
    </ResultCard>
  );
}
