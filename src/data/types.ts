// --- Shared types ---
export type Genre =
  | "indie-rock"
  | "bedroom-pop"
  | "hip-hop"
  | "trap"
  | "rap"
  | "pop"
  | "r-and-b"
  | "soul";

export const GENRES: { value: Genre; label: string }[] = [
  { value: "indie-rock", label: "Indie Rock" },
  { value: "bedroom-pop", label: "Bedroom Pop" },
  { value: "hip-hop", label: "Hip-Hop" },
  { value: "trap", label: "Trap" },
  { value: "rap", label: "Rap" },
  { value: "pop", label: "Pop" },
  { value: "r-and-b", label: "R&B" },
  { value: "soul", label: "Soul" },
];

// --- Chord Progressions ---
export type ChordMood =
  | "melancholic"
  | "uplifting"
  | "dark"
  | "dreamy"
  | "energetic"
  | "nostalgic"
  | "tense"
  | "smooth";

export const CHORD_MOODS: { value: ChordMood; label: string }[] = [
  { value: "melancholic", label: "Melancholic" },
  { value: "uplifting", label: "Uplifting" },
  { value: "dark", label: "Dark" },
  { value: "dreamy", label: "Dreamy" },
  { value: "energetic", label: "Energetic" },
  { value: "nostalgic", label: "Nostalgic" },
  { value: "tense", label: "Tense" },
  { value: "smooth", label: "Smooth" },
];

export interface ChordNote {
  chord: string;
  romanNumeral: string;
  quality: string;
}

export interface ChordProgression {
  id: string;
  genres: Genre[];
  moods: ChordMood[];
  key: string;
  progression: ChordNote[];
  description: string;
  exampleSongs: { title: string; artist: string }[];
  productionNotes?: string;
}

// --- BPM / Tempo ---
export type EnergyLevel = "chill" | "mid" | "hype" | "intense";

export const ENERGY_LEVELS: { value: EnergyLevel; label: string }[] = [
  { value: "chill", label: "Chill" },
  { value: "mid", label: "Mid Energy" },
  { value: "hype", label: "Hype" },
  { value: "intense", label: "Intense" },
];

export interface BpmEntry {
  id: string;
  genres: Genre[];
  energyLevels: EnergyLevel[];
  bpmMin: number;
  bpmMax: number;
  feel: string;
  subgenreNotes?: string;
  exampleTracks: { title: string; artist: string; bpm: number }[];
  tempoTips: string[];
}

// --- Sound Design Tips ---
export type SoundCategory =
  | "guitar-tone"
  | "vocal-recording"
  | "drum-sounds"
  | "synth-keys";

export const SOUND_CATEGORIES: { value: SoundCategory; label: string }[] = [
  { value: "guitar-tone", label: "Guitar Tone" },
  { value: "vocal-recording", label: "Vocal Recording" },
  { value: "drum-sounds", label: "Drum Sounds" },
  { value: "synth-keys", label: "Synth & Keys" },
];

export interface SoundDesignTip {
  tip: string;
  logicProNote?: string;
}

export interface SoundDesignEntry {
  id: string;
  category: SoundCategory;
  genres: Genre[];
  headline: string;
  intro: string;
  tips: SoundDesignTip[];
}
