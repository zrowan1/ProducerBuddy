import { bpmEntries } from "@/data/bpm";
import type { BpmEntry, Genre, EnergyLevel } from "@/data/types";

export function filterBpm(genre: Genre, energy: EnergyLevel): BpmEntry[] {
  return bpmEntries.filter(
    (b) => b.genres.includes(genre) && b.energyLevels.includes(energy)
  );
}
