"use client";

import { useState } from "react";
import type { ChordProgression, Genre, ChordMood } from "@/data/types";
import { filterChords } from "@/lib/filterChords";
import SectionHeading from "@/components/ui/SectionHeading";
import ChordForm from "@/components/chords/ChordForm";
import ChordResultCard from "@/components/chords/ChordResultCard";
import { Music2 } from "lucide-react";

export default function ChordsPage() {
  const [results, setResults] = useState<ChordProgression[] | null>(null);
  const [query, setQuery] = useState<{ genre: string; mood: string } | null>(null);

  function handleSubmit(genre: Genre, mood: ChordMood) {
    setQuery({ genre, mood });
    setResults(filterChords(genre, mood));
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">
        {/* Left column — form */}
        <div className="space-y-6">
          <SectionHeading
            title="Chord Progressions"
            subtitle="Select a genre and mood to find chord progressions that work."
          />
          <div className="bg-surface border border-border rounded-xl p-6">
            <ChordForm onSubmit={handleSubmit} />
          </div>
          <div className="bg-surface border border-border rounded-xl p-4 space-y-2">
            <p className="text-xs font-medium text-text-muted uppercase tracking-wide">How to read the results</p>
            <p className="text-xs text-text-muted leading-relaxed">
              Each chord shows the chord name (e.g. Am), its Roman numeral (i, IV, V7), and quality below. The Roman numeral tells you the chord&apos;s role in the key.
            </p>
          </div>
        </div>

        {/* Right column — results */}
        <div>
          {results === null ? (
            <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center gap-3 border border-dashed border-border rounded-xl p-10">
              <Music2 className="w-10 h-10 text-text-muted" />
              <p className="text-text-secondary font-medium">Select a genre and mood</p>
              <p className="text-text-muted text-sm">Your chord progressions will appear here</p>
            </div>
          ) : results.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center gap-3 border border-dashed border-border rounded-xl p-10">
              <Music2 className="w-10 h-10 text-text-muted" />
              <p className="text-text-secondary font-medium">No progressions found</p>
              <p className="text-text-muted text-sm">
                No progressions yet for{" "}
                <span className="text-text-secondary">{query?.genre}</span> /{" "}
                <span className="text-text-secondary">{query?.mood}</span>.
                Try a different combination.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-text-muted text-sm">
                {results.length} progression{results.length !== 1 ? "s" : ""} found
              </p>
              {results.map((progression) => (
                <ChordResultCard key={progression.id} data={progression} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
