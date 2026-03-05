import { grooveEntries } from "@/data/groove";
import type { GrooveEntry, Genre, GrooveFeel } from "@/data/types";

export function filterGroove(genre: Genre, feel: GrooveFeel): GrooveEntry[] {
  return grooveEntries.filter(
    (e) => e.genres.includes(genre) && e.feel === feel
  );
}
