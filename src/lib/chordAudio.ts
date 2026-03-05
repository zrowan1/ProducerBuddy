// Web Audio API chord playback utility

const CHROMATIC_NOTES = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];

// Enharmonic aliases so chord parsing works with both spellings
const NOTE_ALIASES: Record<string, string> = {
  Db: "C#",
  "D#": "Eb",
  Gb: "F#",
  "G#": "Ab",
  "A#": "Bb",
};

function normalizeNote(note: string): string {
  return NOTE_ALIASES[note] ?? note;
}

function noteToSemitone(note: string): number {
  const normalized = normalizeNote(note);
  const idx = CHROMATIC_NOTES.indexOf(normalized);
  if (idx === -1) return 0;
  return idx;
}

export function noteToFrequency(note: string, octave = 4): number {
  const semitone = noteToSemitone(note);
  // A4 = 440 Hz. C4 is 9 semitones below A4.
  const semitonesFromA4 = semitone - 9 + (octave - 4) * 12;
  return 440 * Math.pow(2, semitonesFromA4 / 12);
}

// Chord interval patterns (semitones above root)
const CHORD_INTERVALS: Record<string, number[]> = {
  major: [0, 4, 7],
  minor: [0, 3, 7],
  dim: [0, 3, 6],
  aug: [0, 4, 8],
  sus2: [0, 2, 7],
  sus4: [0, 5, 7],
  "7": [0, 4, 7, 10],
  maj7: [0, 4, 7, 11],
  m7: [0, 3, 7, 10],
  "m7b5": [0, 3, 6, 10],
  add9: [0, 4, 7, 14],
};

function parseChordSymbol(chord: string): { root: string; intervals: number[] } {
  // Strip octave markers or extra whitespace
  const cleaned = chord.trim();

  // Extract root note (1 or 2 characters)
  const rootMatch = cleaned.match(/^([A-G][b#]?)/);
  if (!rootMatch) return { root: "C", intervals: CHORD_INTERVALS.major };
  const root = rootMatch[1];
  const rest = cleaned.slice(root.length);

  let intervals = CHORD_INTERVALS.major;

  if (rest.startsWith("maj7")) intervals = CHORD_INTERVALS.maj7;
  else if (rest.startsWith("m7b5") || rest.startsWith("ø")) intervals = CHORD_INTERVALS["m7b5"];
  else if (rest.startsWith("m7")) intervals = CHORD_INTERVALS.m7;
  else if (rest.startsWith("m") && !rest.startsWith("maj")) intervals = CHORD_INTERVALS.minor;
  else if (rest.startsWith("dim") || rest.startsWith("°")) intervals = CHORD_INTERVALS.dim;
  else if (rest.startsWith("aug") || rest.startsWith("+")) intervals = CHORD_INTERVALS.aug;
  else if (rest.startsWith("sus2")) intervals = CHORD_INTERVALS.sus2;
  else if (rest.startsWith("sus4") || rest.startsWith("sus")) intervals = CHORD_INTERVALS.sus4;
  else if (rest.startsWith("7")) intervals = CHORD_INTERVALS["7"];
  else if (rest.startsWith("add9")) intervals = CHORD_INTERVALS.add9;

  return { root: normalizeNote(root), intervals };
}

export function parseChordToFreqs(chord: string, octave = 3): number[] {
  const { root, intervals } = parseChordSymbol(chord);
  const rootSemitone = noteToSemitone(root) + octave * 12;
  return intervals.map((interval) => {
    const totalSemitones = rootSemitone + interval;
    const oct = Math.floor(totalSemitones / 12);
    const note = CHROMATIC_NOTES[totalSemitones % 12];
    return noteToFrequency(note, oct);
  });
}

function playChordAtTime(
  freqs: number[],
  audioCtx: AudioContext,
  startTime: number,
  duration: number
): void {
  const masterGain = audioCtx.createGain();
  masterGain.connect(audioCtx.destination);

  // Soft envelope
  masterGain.gain.setValueAtTime(0, startTime);
  masterGain.gain.linearRampToValueAtTime(0.18, startTime + 0.06);
  masterGain.gain.setValueAtTime(0.18, startTime + duration - 0.12);
  masterGain.gain.linearRampToValueAtTime(0, startTime + duration);

  freqs.forEach((freq) => {
    const osc = audioCtx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, startTime);
    osc.connect(masterGain);
    osc.start(startTime);
    osc.stop(startTime + duration);
  });
}

export function playProgression(
  chords: string[],
  bpm = 80,
  onEnd?: () => void
): { stop: () => void } {
  const audioCtx = new AudioContext();
  const secondsPerBeat = 60 / bpm;
  const chordDuration = secondsPerBeat * 2; // 2 beats per chord

  const startTime = audioCtx.currentTime + 0.05;

  chords.forEach((chord, i) => {
    const freqs = parseChordToFreqs(chord);
    playChordAtTime(freqs, audioCtx, startTime + i * chordDuration, chordDuration);
  });

  const totalDuration = chords.length * chordDuration;
  const timeoutId = setTimeout(() => {
    audioCtx.close();
    onEnd?.();
  }, (totalDuration + 0.3) * 1000);

  return {
    stop: () => {
      clearTimeout(timeoutId);
      audioCtx.close();
      onEnd?.();
    },
  };
}
