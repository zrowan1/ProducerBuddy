"use client";

import { useState } from "react";
import { Drum } from "lucide-react";
import SelectInput from "@/components/ui/SelectInput";
import { GENRES, GROOVE_FEELS } from "@/data/types";
import type { Genre, GrooveFeel } from "@/data/types";

interface GrooveFormProps {
  onSubmit: (genre: Genre, feel: GrooveFeel) => void;
}

export default function GrooveForm({ onSubmit }: GrooveFormProps) {
  const [genre, setGenre] = useState<string>("");
  const [feel, setFeel] = useState<string>("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!genre || !feel) return;
    onSubmit(genre as Genre, feel as GrooveFeel);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <SelectInput
        id="groove-genre"
        label="Genre"
        value={genre}
        onChange={setGenre}
        options={GENRES}
        placeholder="Select genre…"
      />
      <SelectInput
        id="groove-feel"
        label="Groove Feel"
        value={feel}
        onChange={setFeel}
        options={GROOVE_FEELS}
        placeholder="Select feel…"
      />
      <button
        type="submit"
        disabled={!genre || !feel}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold text-sm transition-all
          bg-accent-fuchsia text-white hover:bg-fuchsia-400 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Drum size={16} />
        Get Groove Tips
      </button>
    </form>
  );
}
