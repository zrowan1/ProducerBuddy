"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import SelectInput from "@/components/ui/SelectInput";
import { ROOT_NOTES, SCALE_TYPES } from "@/data/types";
import type { RootNote, ScaleType } from "@/data/types";

interface ScaleFormProps {
  onSubmit: (root: RootNote, scaleType: ScaleType) => void;
}

export default function ScaleForm({ onSubmit }: ScaleFormProps) {
  const [root, setRoot] = useState<string>("");
  const [scaleType, setScaleType] = useState<string>("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!root || !scaleType) return;
    onSubmit(root as RootNote, scaleType as ScaleType);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <SelectInput
        id="scale-root"
        label="Root Note"
        value={root}
        onChange={setRoot}
        options={ROOT_NOTES}
        placeholder="Select root note…"
      />
      <SelectInput
        id="scale-type"
        label="Scale Type"
        value={scaleType}
        onChange={setScaleType}
        options={SCALE_TYPES}
        placeholder="Select scale type…"
      />
      <button
        type="submit"
        disabled={!root || !scaleType}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold text-sm transition-all
          bg-accent-emerald text-white hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Search size={16} />
        Find Scale
      </button>
    </form>
  );
}
