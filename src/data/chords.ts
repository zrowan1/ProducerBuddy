import type { ChordProgression } from "./types";

export const chordProgressions: ChordProgression[] = [
  // ── INDIE ROCK ──────────────────────────────────────────────────────────────
  {
    id: "indie-rock-melancholic-am",
    genres: ["indie-rock", "bedroom-pop"],
    moods: ["melancholic", "nostalgic"],
    key: "A minor",
    progression: [
      { chord: "Am", romanNumeral: "i", quality: "minor" },
      { chord: "F", romanNumeral: "VI", quality: "major" },
      { chord: "C", romanNumeral: "III", quality: "major" },
      { chord: "G", romanNumeral: "VII", quality: "major" },
    ],
    description:
      "One of the most versatile minor progressions in rock. Works equally well for verse and chorus. The VII chord adds a sense of arrival without fully resolving.",
    exampleSongs: [
      { title: "Mr. Brightside", artist: "The Killers" },
      { title: "Wonderwall", artist: "Oasis" },
      { title: "The Night Will Always Win", artist: "Manchester Orchestra" },
    ],
    productionNotes:
      "Try strumming the Am and F with a capo on the 2nd fret to get a brighter, more jangly tone common in bedroom pop.",
  },
  {
    id: "indie-rock-uplifting-c",
    genres: ["indie-rock", "pop"],
    moods: ["uplifting", "energetic"],
    key: "C major",
    progression: [
      { chord: "C", romanNumeral: "I", quality: "major" },
      { chord: "G", romanNumeral: "V", quality: "major" },
      { chord: "Am", romanNumeral: "vi", quality: "minor" },
      { chord: "F", romanNumeral: "IV", quality: "major" },
    ],
    description:
      "The I–V–vi–IV — arguably the most successful chord progression in modern music. Anthemic, open, and endlessly reusable. Works in any key.",
    exampleSongs: [
      { title: "Let It Be", artist: "The Beatles" },
      { title: "With or Without You", artist: "U2" },
      { title: "No Woman No Cry", artist: "Bob Marley" },
    ],
    productionNotes:
      "In Logic Pro, try running a Pedalboard plugin with a light chorus and delay on the rhythm guitar to open up the sound.",
  },
  {
    id: "indie-rock-dark-em",
    genres: ["indie-rock"],
    moods: ["dark", "tense"],
    key: "E minor",
    progression: [
      { chord: "Em", romanNumeral: "i", quality: "minor" },
      { chord: "C", romanNumeral: "VI", quality: "major" },
      { chord: "G", romanNumeral: "III", quality: "major" },
      { chord: "D", romanNumeral: "VII", quality: "major" },
    ],
    description:
      "An E minor variant of the classic minor rock progression. The low open E string on guitar adds natural rumble and tension. Common in post-punk and alt-rock.",
    exampleSongs: [
      { title: "Bittersweet Symphony", artist: "The Verve" },
      { title: "Karma Police", artist: "Radiohead" },
    ],
    productionNotes:
      "Record the rhythm guitar with slight overdrive — not full distortion. In Amp Designer, the British Stack clean channel with the drive at 20% captures this texture.",
  },
  {
    id: "indie-rock-dreamy-d",
    genres: ["indie-rock", "bedroom-pop"],
    moods: ["dreamy", "nostalgic"],
    key: "D major",
    progression: [
      { chord: "D", romanNumeral: "I", quality: "major" },
      { chord: "A", romanNumeral: "V", quality: "major" },
      { chord: "Bm", romanNumeral: "vi", quality: "minor" },
      { chord: "G", romanNumeral: "IV", quality: "major" },
    ],
    description:
      "The I–V–vi–IV in D major. The open D and A strings on guitar give this a bright, ringing quality perfect for dreamy, sunlit indie tracks.",
    exampleSongs: [
      { title: "Sofia", artist: "Clairo" },
      { title: "Motion Sickness", artist: "Phoebe Bridgers" },
    ],
    productionNotes:
      "Use a capo at the 2nd fret and play in C-shape fingerings. Stack two takes — one panned 30L, one 30R — for a wide, intimate stereo spread.",
  },
  {
    id: "indie-rock-energetic-e",
    genres: ["indie-rock"],
    moods: ["energetic", "uplifting"],
    key: "E major",
    progression: [
      { chord: "E", romanNumeral: "I", quality: "major" },
      { chord: "B", romanNumeral: "V", quality: "major" },
      { chord: "A", romanNumeral: "IV", quality: "major" },
      { chord: "B", romanNumeral: "V", quality: "major" },
    ],
    description:
      "The power trio I–V–IV–V. Open E, B, and A chords on guitar deliver maximum sustain and resonance. Classic for driving, anthemic rock.",
    exampleSongs: [
      { title: "R U Mine?", artist: "Arctic Monkeys" },
      { title: "Do I Wanna Know?", artist: "Arctic Monkeys" },
    ],
    productionNotes:
      "Drive the input hard into a tube-amp sim. In Logic, use the Amp Designer 'Vintage British' preset — crank gain to 60%, let the speaker breathe.",
  },

  // ── BEDROOM POP ─────────────────────────────────────────────────────────────
  {
    id: "bedroom-pop-dreamy-gmaj7",
    genres: ["bedroom-pop", "indie-rock"],
    moods: ["dreamy", "smooth"],
    key: "G major",
    progression: [
      { chord: "Gmaj7", romanNumeral: "Imaj7", quality: "major seventh" },
      { chord: "Em7", romanNumeral: "vi7", quality: "minor seventh" },
      { chord: "Cmaj7", romanNumeral: "IVmaj7", quality: "major seventh" },
      { chord: "D", romanNumeral: "V", quality: "major" },
    ],
    description:
      "Adding maj7 extensions to the I and IV makes this feel softer and more introspective — less driving, more floating. Perfect for late-night bedroom pop.",
    exampleSongs: [
      { title: "Bags", artist: "Clairo" },
      { title: "Shyaway", artist: "Cavetown" },
    ],
    productionNotes:
      "Use a fingerpicked guitar pattern instead of strumming. Record into a condenser mic close to the guitar body for extra warmth and intimacy.",
  },
  {
    id: "bedroom-pop-melancholic-am7",
    genres: ["bedroom-pop"],
    moods: ["melancholic", "nostalgic", "dreamy"],
    key: "A minor",
    progression: [
      { chord: "Am7", romanNumeral: "i7", quality: "minor seventh" },
      { chord: "Fmaj7", romanNumeral: "VImaj7", quality: "major seventh" },
      { chord: "Cmaj7", romanNumeral: "IIImaj7", quality: "major seventh" },
      { chord: "Em7", romanNumeral: "v7", quality: "minor seventh" },
    ],
    description:
      "A fully extended minor progression with 7th chords throughout. The Em7 at the end adds ambiguity — it's the v7 instead of the expected G, giving it a softer, more uncertain feel.",
    exampleSongs: [
      { title: "Liability", artist: "Lorde" },
      { title: "You & Me", artist: "EDEN" },
    ],
    productionNotes:
      "Thicken the sound with a lightly saturated pad layer underneath. In Logic, ES2 with a slow attack and long release works well as a bed.",
  },
  {
    id: "bedroom-pop-uplifting-c",
    genres: ["bedroom-pop", "pop"],
    moods: ["uplifting", "dreamy"],
    key: "C major",
    progression: [
      { chord: "C", romanNumeral: "I", quality: "major" },
      { chord: "Am", romanNumeral: "vi", quality: "minor" },
      { chord: "F", romanNumeral: "IV", quality: "major" },
      { chord: "G", romanNumeral: "V", quality: "major" },
    ],
    description:
      "The classic I–vi–IV–V '50s progression updated for bedroom pop. The vi landing before the IV gives it a wistful, hopeful quality.",
    exampleSongs: [
      { title: "Ribs", artist: "Lorde" },
      { title: "Skinny Love", artist: "Bon Iver" },
    ],
    productionNotes:
      "Add a subtle lo-fi vinyl noise underneath at -20dB. In Logic, use the Vintage VHS plugin with minimal artifacts to add just enough grain.",
  },

  // ── HIP-HOP / RAP ───────────────────────────────────────────────────────────
  {
    id: "hip-hop-dark-dm",
    genres: ["hip-hop", "trap", "rap"],
    moods: ["dark", "tense"],
    key: "D minor",
    progression: [
      { chord: "Dm", romanNumeral: "i", quality: "minor" },
      { chord: "Bb", romanNumeral: "VI", quality: "major" },
      { chord: "Gm", romanNumeral: "iv", quality: "minor" },
      { chord: "A", romanNumeral: "V", quality: "major" },
    ],
    description:
      "Dark, cinematic minor progression. The iv–V movement at the end creates a sense of dread and anticipation. Common in drill and moody trap.",
    exampleSongs: [
      { title: "Sicko Mode", artist: "Travis Scott" },
      { title: "HUMBLE.", artist: "Kendrick Lamar" },
    ],
    productionNotes:
      "Sample a minor chord stab, then chop it rhythmically. Apply heavy compression and a short reverb (under 1s) to keep it punchy and claustrophobic.",
  },
  {
    id: "hip-hop-melancholic-fm",
    genres: ["hip-hop", "rap"],
    moods: ["melancholic", "nostalgic"],
    key: "F minor",
    progression: [
      { chord: "Fm", romanNumeral: "i", quality: "minor" },
      { chord: "Db", romanNumeral: "VI", quality: "major" },
      { chord: "Ab", romanNumeral: "III", quality: "major" },
      { chord: "Eb", romanNumeral: "VII", quality: "major" },
    ],
    description:
      "A deeply emotional minor progression common in soulful rap and boom-bap. The III–VII movement creates a sense of yearning and reflection.",
    exampleSongs: [
      { title: "Swimming Pools (Drank)", artist: "Kendrick Lamar" },
      { title: "u", artist: "Kendrick Lamar" },
    ],
    productionNotes:
      "Chop a jazz piano or Rhodes sample over this progression. Pitch and time-stretch carefully — Logic's Flex Time in Rhythmic mode works well for preserving the groove.",
  },
  {
    id: "hip-hop-smooth-cmaj7",
    genres: ["hip-hop", "r-and-b"],
    moods: ["smooth", "uplifting"],
    key: "C major",
    progression: [
      { chord: "Cmaj7", romanNumeral: "Imaj7", quality: "major seventh" },
      { chord: "Am7", romanNumeral: "vi7", quality: "minor seventh" },
      { chord: "Dm7", romanNumeral: "ii7", quality: "minor seventh" },
      { chord: "G7", romanNumeral: "V7", quality: "dominant seventh" },
    ],
    description:
      "A jazz-influenced ii–V–I extension. The dominant G7 creates a smooth tension that resolves back to the Cmaj7 perfectly. Used in lounge rap and conscious hip-hop.",
    exampleSongs: [
      { title: "The Blacker the Berry", artist: "Kendrick Lamar" },
      { title: "Be Careful", artist: "Cardi B" },
    ],
    productionNotes:
      "Layer a live bass guitar following the root notes. Record it DI and then reamp through a virtual bass amp in Logic's Bass Amp Designer for warmth.",
  },
  {
    id: "hip-hop-energetic-bm",
    genres: ["hip-hop", "trap"],
    moods: ["energetic", "dark"],
    key: "B minor",
    progression: [
      { chord: "Bm", romanNumeral: "i", quality: "minor" },
      { chord: "G", romanNumeral: "VI", quality: "major" },
      { chord: "D", romanNumeral: "III", quality: "major" },
      { chord: "F#m", romanNumeral: "v", quality: "minor" },
    ],
    description:
      "A high-energy minor loop. The B–G–D movement gives the illusion of lifting before the F#m pulls it back. Common in energetic trap and chase-scene type beats.",
    exampleSongs: [
      { title: "Pick Up the Phone", artist: "Travis Scott & Young Thug" },
    ],
    productionNotes:
      "Program this on a distorted 808 synth bass, one chord per bar. Pair with a sparse, stuttering hi-hat pattern.",
  },

  // ── TRAP ────────────────────────────────────────────────────────────────────
  {
    id: "trap-dark-cm",
    genres: ["trap"],
    moods: ["dark", "tense"],
    key: "C minor",
    progression: [
      { chord: "Cm", romanNumeral: "i", quality: "minor" },
      { chord: "Ab", romanNumeral: "VI", quality: "major" },
      { chord: "Bb", romanNumeral: "VII", quality: "major" },
      { chord: "Cm", romanNumeral: "i", quality: "minor" },
    ],
    description:
      "A two-bar loop in C minor. The VII (Bb) adds a brief moment of brightness before falling back to the tonic. Works well when looped — the repetition builds pressure.",
    exampleSongs: [
      { title: "beibs in the trap", artist: "Travis Scott" },
      { title: "Goosebumps", artist: "Travis Scott" },
    ],
    productionNotes:
      "Use a short string stab sample, heavily filtered with a low-pass at 1kHz, for a dark, muffled texture. 808s should be tuned to the root C.",
  },
  {
    id: "trap-melodic-gm",
    genres: ["trap", "hip-hop"],
    moods: ["melancholic", "smooth"],
    key: "G minor",
    progression: [
      { chord: "Gm", romanNumeral: "i", quality: "minor" },
      { chord: "Dm", romanNumeral: "v", quality: "minor" },
      { chord: "Eb", romanNumeral: "VI", quality: "major" },
      { chord: "Bb", romanNumeral: "III", quality: "major" },
    ],
    description:
      "A melodic trap progression that moves through all four chords smoothly. Common in emo-rap and melodic trap — the v minor instead of V major keeps the energy subdued.",
    exampleSongs: [
      { title: "Lucid Dreams", artist: "Juice WRLD" },
      { title: "The Search", artist: "NF" },
    ],
    productionNotes:
      "Use a soft piano or Rhodes sound for the chords. Auto-Tune the melody vocals to match the minor scale — Logic's Pitch Correction plugin in Auto mode.",
  },

  // ── POP ─────────────────────────────────────────────────────────────────────
  {
    id: "pop-uplifting-g",
    genres: ["pop", "indie-rock"],
    moods: ["uplifting", "energetic"],
    key: "G major",
    progression: [
      { chord: "G", romanNumeral: "I", quality: "major" },
      { chord: "D", romanNumeral: "V", quality: "major" },
      { chord: "Em", romanNumeral: "vi", quality: "minor" },
      { chord: "C", romanNumeral: "IV", quality: "major" },
    ],
    description:
      "The I–V–vi–IV in G. The bright key and simple voice leading make this immediately sing-along-able. Dominant in radio pop from every decade.",
    exampleSongs: [
      { title: "Someone Like You", artist: "Adele" },
      { title: "Let Her Go", artist: "Passenger" },
      { title: "Stay With Me", artist: "Sam Smith" },
    ],
    productionNotes:
      "In production, consider using a synth pad doubling the chords in the background to fill the low-mid space, especially in the chorus.",
  },
  {
    id: "pop-dark-dm",
    genres: ["pop"],
    moods: ["dark", "tense"],
    key: "D minor",
    progression: [
      { chord: "Dm", romanNumeral: "i", quality: "minor" },
      { chord: "Am", romanNumeral: "v", quality: "minor" },
      { chord: "Bb", romanNumeral: "VI", quality: "major" },
      { chord: "C", romanNumeral: "VII", quality: "major" },
    ],
    description:
      "A tense, driving minor progression in pop. The VII (C) chord before resolving back to Dm creates a push-and-pull that works perfectly for pre-chorus builds.",
    exampleSongs: [
      { title: "Rolling in the Deep", artist: "Adele" },
      { title: "Bad Guy", artist: "Billie Eilish" },
    ],
    productionNotes:
      "Try a stabbed pizzicato string sound on beats 2 and 4 to reinforce the minor feel without being too overt. Layer under the synth chords.",
  },
  {
    id: "pop-smooth-bb",
    genres: ["pop", "r-and-b"],
    moods: ["smooth", "uplifting"],
    key: "Bb major",
    progression: [
      { chord: "Bbmaj7", romanNumeral: "Imaj7", quality: "major seventh" },
      { chord: "Gm7", romanNumeral: "vi7", quality: "minor seventh" },
      { chord: "Ebmaj7", romanNumeral: "IVmaj7", quality: "major seventh" },
      { chord: "F", romanNumeral: "V", quality: "major" },
    ],
    description:
      "A lush Bb major progression with 7th extensions on the I and IV. Feels warm and professional. Standard in R&B-inflected pop ballads.",
    exampleSongs: [
      { title: "Ordinary People", artist: "John Legend" },
      { title: "All of Me", artist: "John Legend" },
    ],
    productionNotes:
      "Voice the chords on a grand piano — Logic's Steinway preset in the Piano library. Use light sustain pedal simulation. Add a gentle string pad on the chorus.",
  },

  // ── R&B / SOUL ──────────────────────────────────────────────────────────────
  {
    id: "rb-soul-smooth-fmaj7",
    genres: ["r-and-b", "soul", "pop"],
    moods: ["smooth", "uplifting"],
    key: "F major",
    progression: [
      { chord: "Fmaj7", romanNumeral: "Imaj7", quality: "major seventh" },
      { chord: "Dm7", romanNumeral: "vi7", quality: "minor seventh" },
      { chord: "Gm7", romanNumeral: "ii7", quality: "minor seventh" },
      { chord: "C7", romanNumeral: "V7", quality: "dominant seventh" },
    ],
    description:
      "Classic soul ii–V–I extended to a four-bar loop. The ii7–V7–Imaj7 movement is the backbone of jazz and soul harmony. Warm, timeless, endlessly reusable.",
    exampleSongs: [
      { title: "Adorn", artist: "Miguel" },
      { title: "Golden", artist: "Jill Scott" },
      { title: "No Air", artist: "Jordin Sparks" },
    ],
    productionNotes:
      "Use a Rhodes electric piano (Logic's Vintage Electric Piano) through a light chorus and spring reverb. Keep the voicings close-position in the mid-range.",
  },
  {
    id: "rb-dark-gm",
    genres: ["r-and-b", "soul"],
    moods: ["dark", "melancholic"],
    key: "G minor",
    progression: [
      { chord: "Gm7", romanNumeral: "i7", quality: "minor seventh" },
      { chord: "Cm7", romanNumeral: "iv7", quality: "minor seventh" },
      { chord: "Fmaj7", romanNumeral: "VIImaj7", quality: "major seventh" },
      { chord: "Ebmaj7", romanNumeral: "VImaj7", quality: "major seventh" },
    ],
    description:
      "A descending minor progression moving through subdued 7th chords. The Fmaj7 and Ebmaj7 are borrowed from the relative major, giving it a sophisticated, neo-soul quality.",
    exampleSongs: [
      { title: "Bag Lady", artist: "Erykah Badu" },
      { title: "On & On", artist: "Erykah Badu" },
    ],
    productionNotes:
      "Program a finger-snapped rhythm track underneath. Layer a Fender Rhodes and a subtle 7th-chord synth pad. Keep the low end clean — let the bass line carry the movement.",
  },
  {
    id: "rb-smooth-ebmaj",
    genres: ["r-and-b", "soul"],
    moods: ["smooth", "dreamy"],
    key: "Eb major",
    progression: [
      { chord: "Ebmaj9", romanNumeral: "Imaj9", quality: "major ninth" },
      { chord: "Cm9", romanNumeral: "vi9", quality: "minor ninth" },
      { chord: "Abmaj7", romanNumeral: "IVmaj7", quality: "major seventh" },
      { chord: "Bb7sus4", romanNumeral: "V7sus4", quality: "dominant sus4" },
    ],
    description:
      "An advanced smooth R&B progression using 9th extensions and a suspended dominant. The Bb7sus4 creates a floating, unresolved tension that pulls back to the Ebmaj9 beautifully.",
    exampleSongs: [
      { title: "Butterfly", artist: "Mariah Carey" },
      { title: "Overprotected", artist: "Whitney Houston" },
    ],
    productionNotes:
      "Voice these on a jazz piano with spread voicings. In Logic, the Jazz Steinway preset with a touch of room reverb captures the smooth R&B production feel.",
  },
  {
    id: "rb-nostalgic-am7",
    genres: ["r-and-b", "pop", "soul"],
    moods: ["nostalgic", "melancholic"],
    key: "A minor",
    progression: [
      { chord: "Am7", romanNumeral: "i7", quality: "minor seventh" },
      { chord: "Dm7", romanNumeral: "iv7", quality: "minor seventh" },
      { chord: "Fmaj7", romanNumeral: "VImaj7", quality: "major seventh" },
      { chord: "E7", romanNumeral: "V7", quality: "dominant seventh" },
    ],
    description:
      "The i–iv–VI–V7 movement creates a beautifully nostalgic minor loop. The E7 dominant (with a major 3rd, G#) adds a classical harmonic pull back to the Am7.",
    exampleSongs: [
      { title: "Creep", artist: "Radiohead" },
      { title: "Earned It", artist: "The Weeknd" },
    ],
    productionNotes:
      "Layer falsetto harmonies over the Am7 and Dm7 chords for a lush, neo-soul texture. Apply a thick plate reverb to the vocal layers in Logic's Space Designer.",
  },

  // ── SOUL ────────────────────────────────────────────────────────────────────
  {
    id: "soul-uplifting-f",
    genres: ["soul", "r-and-b"],
    moods: ["uplifting", "energetic"],
    key: "F major",
    progression: [
      { chord: "F", romanNumeral: "I", quality: "major" },
      { chord: "Bb", romanNumeral: "IV", quality: "major" },
      { chord: "C7", romanNumeral: "V7", quality: "dominant seventh" },
      { chord: "F", romanNumeral: "I", quality: "major" },
    ],
    description:
      "Classic I–IV–V7 gospel and soul movement. Simple but powerful — the V7 dominant chord creates a strong pull to the I. Essential in traditional soul and gospel arrangements.",
    exampleSongs: [
      { title: "Respect", artist: "Aretha Franklin" },
      { title: "Think", artist: "Aretha Franklin" },
    ],
    productionNotes:
      "Add a gospel organ (Logic's Vintage B3) with a rotating Leslie speaker effect. Pair with a punchy brass section stab on beat 2 for classic soul energy.",
  },
  {
    id: "soul-smooth-dm7",
    genres: ["soul", "r-and-b", "hip-hop"],
    moods: ["smooth", "nostalgic"],
    key: "D minor",
    progression: [
      { chord: "Dm7", romanNumeral: "i7", quality: "minor seventh" },
      { chord: "Gm7", romanNumeral: "iv7", quality: "minor seventh" },
      { chord: "Bbmaj7", romanNumeral: "VImaj7", quality: "major seventh" },
      { chord: "Am7b5", romanNumeral: "v7b5", quality: "half-diminished" },
    ],
    description:
      "A deeply soulful minor progression. The Am7b5 (half-diminished) at the end adds an unusual, sophisticated tension — borrowed from the jazz harmony world.",
    exampleSongs: [
      { title: "A Change is Gonna Come", artist: "Sam Cooke" },
      { title: "The Tracks of My Tears", artist: "Smokey Robinson" },
    ],
    productionNotes:
      "Use a muted Wah-Wah guitar on the rhythmic stabs. In Logic, add a Pedalboard with an Auto-Wah effect — it gives that vintage soul guitar sound without the studio gear.",
  },
  {
    id: "soul-dreamy-abmaj",
    genres: ["soul", "bedroom-pop"],
    moods: ["dreamy", "smooth"],
    key: "Ab major",
    progression: [
      { chord: "Abmaj7", romanNumeral: "Imaj7", quality: "major seventh" },
      { chord: "Fm7", romanNumeral: "vi7", quality: "minor seventh" },
      { chord: "Dbmaj7", romanNumeral: "IVmaj7", quality: "major seventh" },
      { chord: "Eb7", romanNumeral: "V7", quality: "dominant seventh" },
    ],
    description:
      "A warm, dreamy major 7th loop in Ab. The key of Ab is famously rich on piano and keys — all the black keys add a natural warmth and darkness to even uplifting progressions.",
    exampleSongs: [
      { title: "If I Ain't Got You", artist: "Alicia Keys" },
      { title: "No One", artist: "Alicia Keys" },
    ],
    productionNotes:
      "Play these chords with a grand piano in the mid-to-upper register. Don't use the sustain pedal aggressively — let the notes decay naturally for a breathing, open texture.",
  },
];
