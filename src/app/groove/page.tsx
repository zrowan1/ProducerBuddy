"use client";

import { useState } from "react";
import { Drum, BookOpen } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GrooveForm from "@/components/groove/GrooveForm";
import GrooveResultCard from "@/components/groove/GrooveResultCard";
import { filterGroove } from "@/lib/filterGroove";
import type { Genre, GrooveFeel, GrooveEntry } from "@/data/types";

export default function GroovePage() {
  const [results, setResults] = useState<GrooveEntry[] | null>(null);

  function handleSubmit(genre: Genre, feel: GrooveFeel) {
    setResults(filterGroove(genre, feel));
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">
        {/* Left: Form */}
        <div className="space-y-6">
          <SectionHeading
            title="Groove & Swing Guide"
            subtitle="Genre-specific quantize settings, swing percentages, and Logic Pro steps to nail the right feel."
          />
          <GrooveForm onSubmit={handleSubmit} />

          {/* Info */}
          <div className="bg-surface border border-border rounded-xl p-4 space-y-3">
            <p className="text-xs font-semibold text-text-muted uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen size={12} /> Groove Feels
            </p>
            {[
              { label: "Straight", desc: "All notes locked to the grid. Mechanical, precise, and powerful." },
              { label: "Swing", desc: "Every second 16th note pushed late. Adds nod and groove." },
              { label: "Shuffle", desc: "Extreme swing at 66%+ — triplet-based, loping feel." },
              { label: "Humanized", desc: "Controlled randomness — subtle timing and velocity variation for a live feel." },
            ].map(({ label, desc }) => (
              <div key={label}>
                <p className="text-xs font-semibold text-text-secondary">{label}</p>
                <p className="text-xs text-text-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Results */}
        <div>
          {results === null ? (
            <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-border rounded-2xl text-center px-6">
              <Drum size={32} className="text-text-muted mb-3" />
              <p className="text-text-secondary font-medium">Select a genre and feel</p>
              <p className="text-text-muted text-sm mt-1">Your groove and swing settings will appear here.</p>
            </div>
          ) : results.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-border rounded-2xl text-center px-6">
              <Drum size={32} className="text-text-muted mb-3" />
              <p className="text-text-secondary font-medium">No results for that combination</p>
              <p className="text-text-muted text-sm mt-1">Try a different genre or feel.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-text-muted text-sm">{results.length} result{results.length !== 1 ? "s" : ""} found</p>
              {results.map((entry) => (
                <GrooveResultCard key={entry.id} entry={entry} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
