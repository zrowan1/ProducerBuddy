"use client";

import { useState } from "react";
import type { Genre, EnergyLevel } from "@/data/types";
import { GENRES, ENERGY_LEVELS } from "@/data/types";
import SelectInput from "@/components/ui/SelectInput";
import { Search } from "lucide-react";

interface BpmFormProps {
  onSubmit: (genre: Genre, energy: EnergyLevel) => void;
}

export default function BpmForm({ onSubmit }: BpmFormProps) {
  const [genre, setGenre] = useState<string>("");
  const [energy, setEnergy] = useState<string>("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!genre || !energy) return;
    onSubmit(genre as Genre, energy as EnergyLevel);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <SelectInput
        id="bpm-genre"
        label="Genre"
        value={genre}
        options={GENRES}
        onChange={setGenre}
        placeholder="Select a genre..."
      />
      <SelectInput
        id="bpm-energy"
        label="Energy Level"
        value={energy}
        options={ENERGY_LEVELS}
        onChange={setEnergy}
        placeholder="Select energy level..."
      />
      <button
        type="submit"
        disabled={!genre || !energy}
        className="w-full flex items-center justify-center gap-2 bg-accent-cyan hover:bg-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed text-black font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
      >
        <Search className="w-4 h-4" />
        Get BPM Guide
      </button>
    </form>
  );
}
