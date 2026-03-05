"use client";

import { useState } from "react";
import { Scissors, BookOpen } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import SampleChopForm from "@/components/sample-chop/SampleChopForm";
import SampleChopResultCard from "@/components/sample-chop/SampleChopResultCard";
import { filterSampleChop } from "@/lib/filterSampleChop";
import type { Genre, ChopStyle, SampleChopEntry } from "@/data/types";

export default function SampleChopPage() {
  const [results, setResults] = useState<SampleChopEntry[] | null>(null);

  function handleSubmit(genre: Genre, chopStyle: ChopStyle) {
    setResults(filterSampleChop(genre, chopStyle));
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">
        {/* Left: Form */}
        <div className="space-y-6">
          <SectionHeading
            title="Sample Chop Guide"
            subtitle="Genre-specific techniques for chopping, flipping, and processing samples — with Logic Pro workflows."
          />
          <SampleChopForm onSubmit={handleSubmit} />

          {/* Info Box */}
          <div className="bg-surface border border-border rounded-xl p-4 space-y-3">
            <p className="text-xs font-semibold text-text-muted uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen size={12} /> Chop Styles
            </p>
            {[
              { label: "Straight Chops", desc: "Tight slices hit rhythmically, each chop on a beat or subdivision." },
              { label: "Pitched Flip", desc: "A single slice repitched melodically across a keyboard." },
              { label: "Filtered Loop", desc: "An uncut loop shaped by EQ and filters for texture and space." },
              { label: "Time Stretch", desc: "Tempo-matching a sample without changing its pitch." },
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
              <Scissors size={32} className="text-text-muted mb-3" />
              <p className="text-text-secondary font-medium">Select a genre and chop style</p>
              <p className="text-text-muted text-sm mt-1">Your sample chopping tips will appear here.</p>
            </div>
          ) : results.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-border rounded-2xl text-center px-6">
              <Scissors size={32} className="text-text-muted mb-3" />
              <p className="text-text-secondary font-medium">No results for that combination</p>
              <p className="text-text-muted text-sm mt-1">Try a different genre or chop style.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-text-muted text-sm">{results.length} result{results.length !== 1 ? "s" : ""} found</p>
              {results.map((entry) => (
                <SampleChopResultCard key={entry.id} entry={entry} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
