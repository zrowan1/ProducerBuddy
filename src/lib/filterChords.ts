import { chordProgressions } from "@/data/chords";
import type { ChordProgression, Genre, ChordMood } from "@/data/types";

export function filterChords(genre: Genre, mood: ChordMood): ChordProgression[] {
  return chordProgressions.filter(
    (c) => c.genres.includes(genre) && c.moods.includes(mood)
  );
}
