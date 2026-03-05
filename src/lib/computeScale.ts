import type { RootNote, ScaleType, ScaleResult } from "@/data/types";
import { scaleTemplates } from "@/data/scales";

// Chromatic notes — prefer sharps for sharp keys, flats for flat keys
const SHARP_NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLAT_NOTES  = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];

// Roots that prefer flat spellings
const FLAT_ROOTS: RootNote[] = ["F", "Bb", "Eb", "Ab"];

function noteArray(root: RootNote): string[] {
  return FLAT_ROOTS.includes(root) ? FLAT_NOTES : SHARP_NOTES;
}

function semitoneIndex(root: RootNote): number {
  // Map both sharp/flat spellings to semitone 0-11
  const map: Record<string, number> = {
    C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4,
    F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8,
    A: 9, "A#": 10, Bb: 10, B: 11,
  };
  return map[root] ?? 0;
}

function buildNote(rootSemitone: number, interval: number, notes: string[]): string {
  return notes[(rootSemitone + interval) % 12];
}

function buildDiatonicChordName(rootNote: string, quality: string): string {
  switch (quality) {
    case "major":      return rootNote;
    case "minor":      return rootNote + "m";
    case "diminished": return rootNote + "dim";
    case "augmented":  return rootNote + "aug";
    default:           return rootNote;
  }
}

function relativeKeyOf(root: RootNote, scaleType: ScaleType, notes: string[]): string {
  const rootSemitone = semitoneIndex(root);
  if (scaleType === "major") {
    // Relative minor is the 6th degree (9 semitones up)
    const relativeRoot = notes[(rootSemitone + 9) % 12];
    return `${relativeRoot} natural minor`;
  }
  if (scaleType === "natural-minor") {
    // Relative major is 3 semitones up
    const relativeRoot = notes[(rootSemitone + 3) % 12];
    return `${relativeRoot} major`;
  }
  return "";
}

export function computeScale(root: RootNote, scaleType: ScaleType): ScaleResult | null {
  const template = scaleTemplates.find((t) => t.scaleType === scaleType);
  if (!template) return null;

  const rootSemitone = semitoneIndex(root);
  const notes = noteArray(root);

  const scaleNotes = template.intervals.map((interval) =>
    buildNote(rootSemitone, interval, notes)
  );

  const diatonicChords =
    template.diatonicQualities.length > 0
      ? template.diatonicQualities.map((quality, i) => ({
          chord: buildDiatonicChordName(scaleNotes[i], quality),
          numeral: template.romanNumerals[i],
          quality,
        }))
      : [];

  const relativeKey = relativeKeyOf(root, scaleType, notes);

  return {
    template,
    root,
    notes: scaleNotes,
    diatonicChords,
    relativeKey,
  };
}
