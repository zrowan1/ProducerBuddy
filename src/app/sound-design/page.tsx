"use client";

import { useState } from "react";
import type { SoundDesignEntry, Genre, SoundCategory } from "@/data/types";
import { filterSoundDesign } from "@/lib/filterSoundDesign";
import SectionHeading from "@/components/ui/SectionHeading";
import SoundDesignForm from "@/components/sound-design/SoundDesignForm";
import TipsList from "@/components/sound-design/TipsList";
import { Sliders } from "lucide-react";

export default function SoundDesignPage() {
  const [results, setResults] = useState<SoundDesignEntry[] | null>(null);
  const [query, setQuery] = useState<{ category: string; genre: string } | null>(null);

  function handleSubmit(category: SoundCategory, genre: Genre) {
    setQuery({ category, genre });
    setResults(filterSoundDesign(category, genre));
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      {/* Top — form */}
      <div className="mb-8">
        <SectionHeading
          title="Sound Design Tips"
          subtitle="Select a category and genre to get actionable tips with Logic Pro guidance."
        />
        <div className="bg-surface border border-border rounded-xl p-6 max-w-xl">
          <SoundDesignForm onSubmit={handleSubmit} />
        </div>
      </div>

      {/* Results */}
      {results === null ? (
        <div className="flex flex-col items-center justify-center min-h-[280px] text-center gap-3 border border-dashed border-border rounded-xl p-10">
          <Sliders className="w-10 h-10 text-text-muted" />
          <p className="text-text-secondary font-medium">Select a category and genre</p>
          <p className="text-text-muted text-sm">Sound design tips will appear here</p>
        </div>
      ) : results.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[280px] text-center gap-3 border border-dashed border-border rounded-xl p-10">
          <Sliders className="w-10 h-10 text-text-muted" />
          <p className="text-text-secondary font-medium">No tips found</p>
          <p className="text-text-muted text-sm">
            No tips yet for{" "}
            <span className="text-text-secondary">{query?.category}</span> /{" "}
            <span className="text-text-secondary">{query?.genre}</span>.
            Try a different combination.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-text-muted text-sm">
            {results.length} tip set{results.length !== 1 ? "s" : ""} found
          </p>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {results.map((entry) => (
              <TipsList key={entry.id} data={entry} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
