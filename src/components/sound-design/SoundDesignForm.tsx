"use client";

import { useState } from "react";
import type { Genre, SoundCategory } from "@/data/types";
import { GENRES, SOUND_CATEGORIES } from "@/data/types";
import SelectInput from "@/components/ui/SelectInput";
import { Search } from "lucide-react";

interface SoundDesignFormProps {
  onSubmit: (category: SoundCategory, genre: Genre) => void;
}

export default function SoundDesignForm({ onSubmit }: SoundDesignFormProps) {
  const [category, setCategory] = useState<string>("");
  const [genre, setGenre] = useState<string>("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!category || !genre) return;
    onSubmit(category as SoundCategory, genre as Genre);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <SelectInput
        id="sd-category"
        label="Category"
        value={category}
        options={SOUND_CATEGORIES}
        onChange={setCategory}
        placeholder="Select a category..."
      />
      <SelectInput
        id="sd-genre"
        label="Genre"
        value={genre}
        options={GENRES}
        onChange={setGenre}
        placeholder="Select a genre..."
      />
      <button
        type="submit"
        disabled={!category || !genre}
        className="w-full flex items-center justify-center gap-2 bg-accent-amber hover:bg-yellow-500 disabled:opacity-40 disabled:cursor-not-allowed text-black font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
      >
        <Search className="w-4 h-4" />
        Get Sound Tips
      </button>
    </form>
  );
}
