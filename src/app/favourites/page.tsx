"use client";

import { Bookmark, Trash2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { useFavourites } from "@/lib/useFavourites";
import ChordResultCard from "@/components/chords/ChordResultCard";
import BpmResultCard from "@/components/bpm/BpmResultCard";
import TipsList from "@/components/sound-design/TipsList";
import ScaleResultCard from "@/components/key-scale/ScaleResultCard";
import SampleChopResultCard from "@/components/sample-chop/SampleChopResultCard";
import GrooveResultCard from "@/components/groove/GrooveResultCard";
import type { FavouriteType } from "@/data/types";

const SECTION_LABELS: Record<FavouriteType, string> = {
  chord: "Chord Progressions",
  bpm: "BPM Guide",
  "sound-design": "Sound Design Tips",
  scale: "Key & Scale",
  "sample-chop": "Sample Chop Guide",
  groove: "Groove & Swing",
};

const TYPE_ORDER: FavouriteType[] = [
  "chord", "bpm", "sound-design", "scale", "sample-chop", "groove",
];

export default function FavouritesPage() {
  const { favourites, removeFavourite } = useFavourites();

  // Group by type
  const grouped = TYPE_ORDER.reduce<Record<FavouriteType, typeof favourites>>(
    (acc, type) => {
      acc[type] = favourites.filter((f) => f.type === type);
      return acc;
    },
    {} as Record<FavouriteType, typeof favourites>
  );

  const total = favourites.length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div>
        <SectionHeading
          title="Saved Favourites"
          subtitle={
            total === 0
              ? "Bookmark results across any tool to save them here."
              : `${total} saved item${total !== 1 ? "s" : ""} — persisted across sessions.`
          }
        />
      </div>

      {total === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-border rounded-2xl text-center px-6">
          <Bookmark size={32} className="text-text-muted mb-3" />
          <p className="text-text-secondary font-medium">No favourites saved yet</p>
          <p className="text-text-muted text-sm mt-1">
            Click the bookmark icon on any result card to save it here.
          </p>
        </div>
      ) : (
        TYPE_ORDER.map((type) => {
          const items = grouped[type];
          if (items.length === 0) return null;
          return (
            <section key={type} className="space-y-4">
              <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider border-b border-border pb-2">
                {SECTION_LABELS[type]} ({items.length})
              </h2>
              {items.map((fav) => (
                <div key={fav.id} className="relative group">
                  {/* Remove button overlay */}
                  <button
                    onClick={() => removeFavourite(fav.id, fav.type)}
                    className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity
                      text-text-muted hover:text-red-400 bg-surface-elevated border border-border rounded-lg p-1.5"
                    aria-label="Remove from favourites"
                  >
                    <Trash2 size={14} />
                  </button>

                  {type === "chord" && (
                    <ChordResultCard data={fav.data} />
                  )}
                  {type === "bpm" && (
                    <BpmResultCard data={fav.data} />
                  )}
                  {type === "sound-design" && (
                    <TipsList data={fav.data} />
                  )}
                  {type === "scale" && (
                    <ScaleResultCard result={fav.data} />
                  )}
                  {type === "sample-chop" && (
                    <SampleChopResultCard entry={fav.data} />
                  )}
                  {type === "groove" && (
                    <GrooveResultCard entry={fav.data} />
                  )}
                </div>
              ))}
            </section>
          );
        })
      )}
    </div>
  );
}
