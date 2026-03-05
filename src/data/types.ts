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

// --- Key & Scale Finder ---
export type RootNote =
  | "C" | "C#" | "D" | "Eb" | "E" | "F"
  | "F#" | "G" | "Ab" | "A" | "Bb" | "B";

export const ROOT_NOTES: { value: RootNote; label: string }[] = [
  { value: "C", label: "C" },
  { value: "C#", label: "C# / Db" },
  { value: "D", label: "D" },
  { value: "Eb", label: "Eb / D#" },
  { value: "E", label: "E" },
  { value: "F", label: "F" },
  { value: "F#", label: "F# / Gb" },
  { value: "G", label: "G" },
  { value: "Ab", label: "Ab / G#" },
  { value: "A", label: "A" },
  { value: "Bb", label: "Bb / A#" },
  { value: "B", label: "B" },
];

export type ScaleType =
  | "major"
  | "natural-minor"
  | "harmonic-minor"
  | "dorian"
  | "mixolydian"
  | "pentatonic-major"
  | "pentatonic-minor"
  | "blues";

export const SCALE_TYPES: { value: ScaleType; label: string }[] = [
  { value: "major", label: "Major (Ionian)" },
  { value: "natural-minor", label: "Natural Minor (Aeolian)" },
  { value: "harmonic-minor", label: "Harmonic Minor" },
  { value: "dorian", label: "Dorian" },
  { value: "mixolydian", label: "Mixolydian" },
  { value: "pentatonic-major", label: "Pentatonic Major" },
  { value: "pentatonic-minor", label: "Pentatonic Minor" },
  { value: "blues", label: "Blues Scale" },
];

export interface ScaleTemplateEntry {
  id: string;
  scaleType: ScaleType;
  displayName: string;
  intervals: number[];
  diatonicQualities: string[];
  romanNumerals: string[];
  mood: string;
  genreSuggestions: Genre[];
  exampleTracks: { title: string; artist: string; key: string }[];
  productionTips: string[];
}

export interface ScaleResult {
  template: ScaleTemplateEntry;
  root: RootNote;
  notes: string[];
  diatonicChords: { chord: string; numeral: string; quality: string }[];
  relativeKey: string;
}

// --- Sample Chop Guide ---
export type ChopStyle =
  | "straight-chops"
  | "pitched-flip"
  | "filtered-loop"
  | "time-stretch";

export const CHOP_STYLES: { value: ChopStyle; label: string }[] = [
  { value: "straight-chops", label: "Straight Chops" },
  { value: "pitched-flip", label: "Pitched Flip" },
  { value: "filtered-loop", label: "Filtered Loop" },
  { value: "time-stretch", label: "Time Stretch" },
];

export interface SampleChopEntry {
  id: string;
  genres: Genre[];
  chopStyle: ChopStyle;
  headline: string;
  intro: string;
  tips: { tip: string; logicProNote?: string }[];
}

// --- Groove & Swing Guide ---
export type GrooveFeel = "straight" | "swing" | "shuffle" | "humanized";

export const GROOVE_FEELS: { value: GrooveFeel; label: string }[] = [
  { value: "straight", label: "Straight" },
  { value: "swing", label: "Swing" },
  { value: "shuffle", label: "Shuffle" },
  { value: "humanized", label: "Humanized" },
];

export interface GrooveEntry {
  id: string;
  genres: Genre[];
  feel: GrooveFeel;
  headline: string;
  quantizeNote: string;
  swingPercentage?: string;
  description: string;
  logicProSettings: string[];
  exampleTracks: { title: string; artist: string }[];
  tips: string[];
}

// --- Favourites ---
export type FavouriteType =
  | "chord"
  | "bpm"
  | "sound-design"
  | "scale"
  | "sample-chop"
  | "groove";

export interface FavouriteItem {
  id: string;
  type: FavouriteType;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any;
  savedAt: number;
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
