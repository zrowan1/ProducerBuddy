import { sampleChopEntries } from "@/data/sample-chop";
import type { SampleChopEntry, Genre, ChopStyle } from "@/data/types";

export function filterSampleChop(genre: Genre, chopStyle: ChopStyle): SampleChopEntry[] {
  return sampleChopEntries.filter(
    (e) => e.genres.includes(genre) && e.chopStyle === chopStyle
  );
}
