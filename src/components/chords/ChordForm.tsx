"use client";

import { useState } from "react";
import type { Genre, ChordMood } from "@/data/types";
import { GENRES, CHORD_MOODS } from "@/data/types";
import SelectInput from "@/components/ui/SelectInput";
import { Search } from "lucide-react";

interface ChordFormProps {
  onSubmit: (genre: Genre, mood: ChordMood) => void;
}

export default function ChordForm({ onSubmit }: ChordFormProps) {
  const [genre, setGenre] = useState<string>("");
  const [mood, setMood] = useState<string>("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!genre || !mood) return;
    onSubmit(genre as Genre, mood as ChordMood);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <SelectInput
        id="chord-genre"
        label="Genre"
        value={genre}
        options={GENRES}
        onChange={setGenre}
        placeholder="Select a genre..."
      />
      <SelectInput
        id="chord-mood"
        label="Mood"
        value={mood}
        options={CHORD_MOODS}
        onChange={setMood}
        placeholder="Select a mood..."
      />
      <button
        type="submit"
        disabled={!genre || !mood}
        className="w-full flex items-center justify-center gap-2 bg-accent-violet hover:bg-violet-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
      >
        <Search className="w-4 h-4" />
        Find Progressions
      </button>
    </form>
  );
}
