"use client";

import { useState } from "react";
import { Scissors } from "lucide-react";
import SelectInput from "@/components/ui/SelectInput";
import { GENRES, CHOP_STYLES } from "@/data/types";
import type { Genre, ChopStyle } from "@/data/types";

interface SampleChopFormProps {
  onSubmit: (genre: Genre, chopStyle: ChopStyle) => void;
}

export default function SampleChopForm({ onSubmit }: SampleChopFormProps) {
  const [genre, setGenre] = useState<string>("");
  const [chopStyle, setChopStyle] = useState<string>("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!genre || !chopStyle) return;
    onSubmit(genre as Genre, chopStyle as ChopStyle);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <SelectInput
        id="chop-genre"
        label="Genre"
        value={genre}
        onChange={setGenre}
        options={GENRES}
        placeholder="Select genre…"
      />
      <SelectInput
        id="chop-style"
        label="Chop Style"
        value={chopStyle}
        onChange={setChopStyle}
        options={CHOP_STYLES}
        placeholder="Select chop style…"
      />
      <button
        type="submit"
        disabled={!genre || !chopStyle}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold text-sm transition-all
          bg-accent-orange text-white hover:bg-orange-400 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Scissors size={16} />
        Get Chop Tips
      </button>
    </form>
  );
}
