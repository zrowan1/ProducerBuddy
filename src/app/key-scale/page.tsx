"use client";

import { useState } from "react";
import { Music2, BookOpen } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ScaleForm from "@/components/key-scale/ScaleForm";
import ScaleResultCard from "@/components/key-scale/ScaleResultCard";
import { computeScale } from "@/lib/computeScale";
import type { RootNote, ScaleType, ScaleResult } from "@/data/types";

export default function KeyScalePage() {
  const [result, setResult] = useState<ScaleResult | null | undefined>(undefined);

  function handleSubmit(root: RootNote, scaleType: ScaleType) {
    setResult(computeScale(root, scaleType));
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">
        {/* Left: Form */}
        <div className="space-y-6">
          <SectionHeading
            title="Key & Scale Finder"
            subtitle="Pick a root note and scale type to get the full scale, diatonic chords, mood context, and Logic Pro production tips."
          />
          <ScaleForm onSubmit={handleSubmit} />

          {/* Info Box */}
          <div className="bg-surface border border-border rounded-xl p-4 space-y-3">
            <p className="text-xs font-semibold text-text-muted uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen size={12} /> About Scales
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              A scale is a set of notes ordered by pitch. The choice of scale defines the mood,
              tension, and emotional character of a piece.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              <span className="text-text-primary font-medium">Diatonic chords</span> are chords built
              entirely from the notes within the scale — any of these chords will harmonically fit
              together.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              <span className="text-text-primary font-medium">Pentatonic</span> and{" "}
              <span className="text-text-primary font-medium">blues scales</span> are 5–6 note subsets
              used melodically — they don&apos;t have diatonic chords but work over progressions in the same key.
            </p>
          </div>
        </div>

        {/* Right: Results */}
        <div>
          {result === undefined ? (
            <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-border rounded-2xl text-center px-6">
              <Music2 size={32} className="text-text-muted mb-3" />
              <p className="text-text-secondary font-medium">Select a root note and scale type</p>
              <p className="text-text-muted text-sm mt-1">Your scale, chords, and tips will appear here.</p>
            </div>
          ) : result === null ? (
            <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-border rounded-2xl text-center px-6">
              <Music2 size={32} className="text-text-muted mb-3" />
              <p className="text-text-secondary font-medium">No scale data found</p>
              <p className="text-text-muted text-sm mt-1">Try a different combination.</p>
            </div>
          ) : (
            <ScaleResultCard result={result} />
          )}
        </div>
      </div>
    </div>
  );
}
