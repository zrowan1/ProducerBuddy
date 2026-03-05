import { soundDesignEntries } from "@/data/sound-design";
import type { SoundDesignEntry, Genre, SoundCategory } from "@/data/types";

export function filterSoundDesign(
  category: SoundCategory,
  genre: Genre
): SoundDesignEntry[] {
  return soundDesignEntries.filter(
    (s) => s.category === category && s.genres.includes(genre)
  );
}
