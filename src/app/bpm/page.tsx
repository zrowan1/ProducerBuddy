"use client";

import { useState } from "react";
import type { BpmEntry, Genre, EnergyLevel } from "@/data/types";
import { filterBpm } from "@/lib/filterBpm";
import SectionHeading from "@/components/ui/SectionHeading";
import BpmForm from "@/components/bpm/BpmForm";
import BpmResultCard from "@/components/bpm/BpmResultCard";
import { Gauge } from "lucide-react";

export default function BpmPage() {
  const [results, setResults] = useState<BpmEntry[] | null>(null);
  const [query, setQuery] = useState<{ genre: string; energy: string } | null>(null);

  function handleSubmit(genre: Genre, energy: EnergyLevel) {
    setQuery({ genre, energy });
    setResults(filterBpm(genre, energy));
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">
        {/* Left column — form */}
        <div className="space-y-6">
          <SectionHeading
            title="BPM Guide"
            subtitle="Select a genre and energy level to find the right tempo."
          />
          <div className="bg-surface border border-border rounded-xl p-6">
            <BpmForm onSubmit={handleSubmit} />
          </div>
          <div className="bg-surface border border-border rounded-xl p-4 space-y-2">
            <p className="text-xs font-medium text-text-muted uppercase tracking-wide">Energy levels</p>
            <div className="space-y-1.5 text-xs text-text-muted">
              <p><span className="text-text-secondary font-medium">Chill</span> — relaxed, laid-back, minimal</p>
              <p><span className="text-text-secondary font-medium">Mid</span> — confident, driving, standard</p>
              <p><span className="text-text-secondary font-medium">Hype</span> — energetic, club-ready, punchy</p>
              <p><span className="text-text-secondary font-medium">Intense</span> — maximum energy, frantic</p>
            </div>
          </div>
        </div>

        {/* Right column — results */}
        <div>
          {results === null ? (
            <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center gap-3 border border-dashed border-border rounded-xl p-10">
              <Gauge className="w-10 h-10 text-text-muted" />
              <p className="text-text-secondary font-medium">Select a genre and energy level</p>
              <p className="text-text-muted text-sm">BPM recommendations will appear here</p>
            </div>
          ) : results.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center gap-3 border border-dashed border-border rounded-xl p-10">
              <Gauge className="w-10 h-10 text-text-muted" />
              <p className="text-text-secondary font-medium">No results found</p>
              <p className="text-text-muted text-sm">
                No BPM data for{" "}
                <span className="text-text-secondary">{query?.genre}</span> /{" "}
                <span className="text-text-secondary">{query?.energy}</span>.
                Try a different combination.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-text-muted text-sm">
                {results.length} result{results.length !== 1 ? "s" : ""} found
              </p>
              {results.map((entry) => (
                <BpmResultCard key={entry.id} data={entry} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
