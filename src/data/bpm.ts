import type { BpmEntry } from "./types";

export const bpmEntries: BpmEntry[] = [
  // ── HIP-HOP ─────────────────────────────────────────────────────────────────
  {
    id: "hip-hop-chill",
    genres: ["hip-hop", "rap"],
    energyLevels: ["chill"],
    bpmMin: 75,
    bpmMax: 95,
    feel: "Laid-back boom-bap groove. Spacious, head-nodding, leaves room for vocal phrasing.",
    subgenreNotes:
      "Classic 90s boom-bap sits right in this range. Lo-fi hip-hop tends toward the lower end (75–85).",
    exampleTracks: [
      { title: "N.Y. State of Mind", artist: "Nas", bpm: 94 },
      { title: "C.R.E.A.M.", artist: "Wu-Tang Clan", bpm: 90 },
      { title: "Shook Ones Pt. II", artist: "Mobb Deep", bpm: 81 },
    ],
    tempoTips: [
      "Keep your hi-hat patterns sparse — let the snare breathe on beat 2 and 4",
      "Chop samples tightly to the grid; even small swing offsets (5–10%) hit differently at this tempo",
      "The kick and bass relationship is everything — make sure your 808 decay matches the BPM",
    ],
  },
  {
    id: "hip-hop-mid",
    genres: ["hip-hop", "rap"],
    energyLevels: ["mid"],
    bpmMin: 90,
    bpmMax: 105,
    feel: "Confident, driving mid-tempo. Works for both aggressive and introspective rap.",
    exampleTracks: [
      { title: "HUMBLE.", artist: "Kendrick Lamar", bpm: 150 },
      { title: "Money Trees", artist: "Kendrick Lamar", bpm: 88 },
      { title: "God's Plan", artist: "Drake", bpm: 77 },
    ],
    tempoTips: [
      "At 90–100 BPM, you can layer syncopated hi-hats without it feeling cluttered",
      "Try a swing setting of 55–65% for a more human, MPC-style groove",
      "A snare roll leading into the chorus at this tempo hits with maximum impact",
    ],
  },
  {
    id: "hip-hop-hype",
    genres: ["hip-hop", "rap"],
    energyLevels: ["hype", "intense"],
    bpmMin: 100,
    bpmMax: 115,
    feel: "High-energy, aggressive hip-hop. Punchy, relentless, club-ready.",
    exampleTracks: [
      { title: "Alright", artist: "Kendrick Lamar", bpm: 109 },
      { title: "Look at Me!", artist: "XXXTentacion", bpm: 128 },
    ],
    tempoTips: [
      "At this tempo, kick drums start to overlap with bass lines — sidechain the bass to the kick",
      "Use a straight 1/16th note hi-hat pattern for maximum energy; triplets add complexity",
      "Keep the arrangement open — a 2-bar loop with space is more powerful than a dense 8-bar loop",
    ],
  },

  // ── TRAP ────────────────────────────────────────────────────────────────────
  {
    id: "trap-chill",
    genres: ["trap", "hip-hop"],
    energyLevels: ["chill"],
    bpmMin: 130,
    bpmMax: 145,
    feel: "Trap at this tempo feels like a slow-motion menace. Written at 130–145 but felt at half-time (~67 BPM feel). Atmospheric, dark, heavy.",
    subgenreNotes:
      "Most trap is written at 130–160 BPM but the listener feels it at half-time. This range = slower, more weighted trap with space for melodic elements.",
    exampleTracks: [
      { title: "Mask Off", artist: "Future", bpm: 150 },
      { title: "XO TOUR Llif3", artist: "Lil Uzi Vert", bpm: 151 },
    ],
    tempoTips: [
      "Program your snare on the '3' of the half-time grid (bar 1 beat 3, bar 2 beat 3) for the classic trap snap",
      "Trap hi-hats at 1/32nd triplets or 1/16th offbeats — velocity variation is essential (high low high low low high)",
      "Tune your 808s to the root note of the chord — they are a melodic instrument, not just rhythm",
    ],
  },
  {
    id: "trap-hype",
    genres: ["trap"],
    energyLevels: ["hype", "intense"],
    bpmMin: 150,
    bpmMax: 165,
    feel: "Maximum trap energy. The hi-hat rolls become a wall of rhythmic texture. 808s hit harder at this tempo.",
    exampleTracks: [
      { title: "Antidote", artist: "Travis Scott", bpm: 150 },
      { title: "Jumpman", artist: "Drake & Future", bpm: 158 },
      { title: "Bad and Boujee", artist: "Migos", bpm: 130 },
    ],
    tempoTips: [
      "Triplet hi-hat rolls (1/32nd triplets) at 155 BPM are the defining sound of modern trap",
      "Keep the kick pattern simple — straight 16th note patterns don't work at this speed; focus on beat 1 and an offbeat",
      "Layer two 808 slides — one short (50ms) and one long (800ms) — for a layered bass attack",
    ],
  },

  // ── RAP ─────────────────────────────────────────────────────────────────────
  {
    id: "rap-chill",
    genres: ["rap"],
    energyLevels: ["chill"],
    bpmMin: 70,
    bpmMax: 88,
    feel: "Slow, deliberate. Maximum space for syllable-dense rap verses. The lower the BPM, the more lyrical complexity a rapper can fit.",
    exampleTracks: [
      { title: "Otis", artist: "Jay-Z & Kanye West", bpm: 93 },
      { title: "New York State of Mind", artist: "Nas", bpm: 94 },
    ],
    tempoTips: [
      "At 70–80 BPM, a sampled drum loop with loose timing beats a perfectly quantized programmed kit",
      "Leave 2-4 beats of breathing room in the verse — silence hits as hard as sound at this tempo",
      "A walking bass line at this BPM locks the entire track into a confident swagger",
    ],
  },

  // ── INDIE ROCK ──────────────────────────────────────────────────────────────
  {
    id: "indie-rock-chill",
    genres: ["indie-rock"],
    energyLevels: ["chill"],
    bpmMin: 75,
    bpmMax: 100,
    feel: "Slow indie — contemplative, moody, or mellow. Tends toward ballad territory.",
    exampleTracks: [
      { title: "Do I Wanna Know?", artist: "Arctic Monkeys", bpm: 85 },
      { title: "Fake Plastic Trees", artist: "Radiohead", bpm: 72 },
    ],
    tempoTips: [
      "At slow tempos, the dynamics of the snare hit carry more weight — use velocity variation heavily",
      "Reverb tails at 75–85 BPM fill the space naturally; don't over-produce the arrangement",
      "Guitar arpeggios in 1/8th notes at 80 BPM feel exactly right — not too rushed, not too sparse",
    ],
  },
  {
    id: "indie-rock-mid",
    genres: ["indie-rock"],
    energyLevels: ["mid"],
    bpmMin: 105,
    bpmMax: 130,
    feel: "Driving, anthemic mid-tempo. The range where most great indie rock anthems live.",
    exampleTracks: [
      { title: "R U Mine?", artist: "Arctic Monkeys", bpm: 127 },
      { title: "Mr. Brightside", artist: "The Killers", bpm: 148 },
      { title: "Take Me Out", artist: "Franz Ferdinand", bpm: 104 },
    ],
    tempoTips: [
      "A half-time feel on the drums at 120 BPM creates an interesting tension against a 120 BPM groove",
      "At 115–125 BPM, a straight 1/8th note chord strum on guitar creates maximum momentum",
      "Live drums at this tempo need tight editing — tighten the kick and snare to within 5ms of the grid",
    ],
  },
  {
    id: "indie-rock-hype",
    genres: ["indie-rock"],
    energyLevels: ["hype", "intense"],
    bpmMin: 140,
    bpmMax: 170,
    feel: "Punk-adjacent indie rock. Raw, frantic, maximally energetic.",
    exampleTracks: [
      { title: "Fluorescent Adolescent", artist: "Arctic Monkeys", bpm: 149 },
      { title: "Maps", artist: "Yeah Yeah Yeahs", bpm: 100 },
    ],
    tempoTips: [
      "At this tempo, simplicity wins — a 4-on-the-floor kick pattern is more powerful than a complex rhythm",
      "Guitar distortion should be dialed back slightly at higher BPMs to prevent the sound from blurring",
      "Record the drummer slightly ahead of the click at 155+ BPM — a fraction of 'rushing' adds urgency",
    ],
  },

  // ── BEDROOM POP ─────────────────────────────────────────────────────────────
  {
    id: "bedroom-pop-chill",
    genres: ["bedroom-pop"],
    energyLevels: ["chill"],
    bpmMin: 68,
    bpmMax: 90,
    feel: "The quintessential bedroom pop tempo — intimate, slightly slow, like a private conversation. Maximizes warmth and lo-fi texture.",
    exampleTracks: [
      { title: "Pretty Girl", artist: "Clairo", bpm: 80 },
      { title: "Bags", artist: "Clairo", bpm: 82 },
      { title: "Shyaway", artist: "Cavetown", bpm: 73 },
    ],
    tempoTips: [
      "Use a slightly swung hi-hat pattern (57–62% swing) for a sleepy, organic groove",
      "A vinyl crackle noise layer at -18dB ties the whole track together at this tempo",
      "Quantize drums to only 70–80% — keep some human imprecision in the timing",
    ],
  },
  {
    id: "bedroom-pop-mid",
    genres: ["bedroom-pop"],
    energyLevels: ["mid"],
    bpmMin: 90,
    bpmMax: 110,
    feel: "More energetic bedroom pop — still intimate but with forward motion. Often used for uplifting or bittersweet moments.",
    subgenreNotes:
      "This range bridges bedroom pop and indie pop — a track at 100 BPM can feel like either depending on the arrangement.",
    exampleTracks: [
      { title: "Softly", artist: "Clairo", bpm: 101 },
      { title: "Prom Dress", artist: "mxmtoon", bpm: 93 },
    ],
    tempoTips: [
      "Use a drum machine at this tempo with minimal velocity variation for a lo-fi machine groove",
      "Layer a tambourine or shaker in 1/8th notes for forward motion without adding density",
      "At 100 BPM, a bass guitar walking in 1/4 notes gives the track a surprisingly sophisticated feel",
    ],
  },

  // ── POP ─────────────────────────────────────────────────────────────────────
  {
    id: "pop-chill",
    genres: ["pop"],
    energyLevels: ["chill"],
    bpmMin: 72,
    bpmMax: 95,
    feel: "Slow pop ballad or introspective pop track. Max emotional impact, minimal rhythmic distraction.",
    exampleTracks: [
      { title: "Someone Like You", artist: "Adele", bpm: 67 },
      { title: "The Scientist", artist: "Coldplay", bpm: 75 },
    ],
    tempoTips: [
      "At slower pop tempos, the build from verse to chorus is more important than the drop — build arrangement, not just loudness",
      "A simple kick on 1 and 3, snare on 2 and 4 is often all you need at 80 BPM — let the song breathe",
      "Long reverb tails (2–4 seconds) fill the space beautifully at slow tempos",
    ],
  },
  {
    id: "pop-mid",
    genres: ["pop"],
    energyLevels: ["mid"],
    bpmMin: 100,
    bpmMax: 120,
    feel: "The sweet spot for mainstream pop. Danceable but not exhausting. Works across streaming platforms.",
    exampleTracks: [
      { title: "Shape of You", artist: "Ed Sheeran", bpm: 96 },
      { title: "Blinding Lights", artist: "The Weeknd", bpm: 171 },
      { title: "Watermelon Sugar", artist: "Harry Styles", bpm: 95 },
    ],
    tempoTips: [
      "At 100–110 BPM, you can subdivide the groove to 1/16th notes without it feeling rushed",
      "A 4-bar drum pattern with variation on bar 4 keeps the groove interesting without complexity",
      "Sidechaining the bass to a ghost kick at this tempo creates a pumping feel even without a four-on-the-floor kick",
    ],
  },
  {
    id: "pop-hype",
    genres: ["pop"],
    energyLevels: ["hype", "intense"],
    bpmMin: 125,
    bpmMax: 145,
    feel: "Dance-pop, synth-pop, electropop. Maximum energy and danceability.",
    exampleTracks: [
      { title: "As It Was", artist: "Harry Styles", bpm: 124 },
      { title: "Anti-Hero", artist: "Taylor Swift", bpm: 97 },
      { title: "Shake It Off", artist: "Taylor Swift", bpm: 160 },
    ],
    tempoTips: [
      "At 130 BPM, a four-on-the-floor kick is irresistible — it's the heartbeat of dance music",
      "Use a synth bass with a short decay to keep the low end tight and rhythmically punchy",
      "A high-passed drum loop layered underneath your programmed kit adds energy without clutter",
    ],
  },

  // ── R&B ──────────────────────────────────────────────────────────────────────
  {
    id: "rb-chill",
    genres: ["r-and-b", "soul"],
    energyLevels: ["chill"],
    bpmMin: 55,
    bpmMax: 85,
    feel: "Slow R&B — maximum sensuality and emotional weight. The slower, the more intimate. Ballad territory.",
    exampleTracks: [
      { title: "Earned It", artist: "The Weeknd", bpm: 65 },
      { title: "Crazy in Love", artist: "Beyoncé", bpm: 99 },
      { title: "No Scrubs", artist: "TLC", bpm: 100 },
    ],
    tempoTips: [
      "Ghost notes on the snare at slow R&B tempos add groove without adding density",
      "A bass guitar with a long note decay and subtle vibrato at 65–75 BPM is deeply satisfying",
      "Try a half-time feel on the main groove — the snare on beat 3 instead of 2 and 4",
    ],
  },
  {
    id: "rb-mid",
    genres: ["r-and-b"],
    energyLevels: ["mid"],
    bpmMin: 85,
    bpmMax: 105,
    feel: "Contemporary R&B — smooth and confident. The range where most modern R&B radio hits live.",
    subgenreNotes:
      "PBR&B (indie R&B) and neo-soul tend toward 85–95 BPM. Commercial R&B and club-ready R&B pushes toward 100–105.",
    exampleTracks: [
      { title: "Climax", artist: "Usher", bpm: 128 },
      { title: "Adorn", artist: "Miguel", bpm: 73 },
      { title: "Do What I Want", artist: "Kid Cudi", bpm: 90 },
    ],
    tempoTips: [
      "A syncopated kick and snare pattern with ghost notes is the foundation of modern R&B at this tempo",
      "Use a drum machine (TR-808 or Linn style) and blend 20–30% real room sound for depth",
      "At 95 BPM, you can have a walking bass line that feels both groovy and understated",
    ],
  },

  // ── SOUL ────────────────────────────────────────────────────────────────────
  {
    id: "soul-chill",
    genres: ["soul"],
    energyLevels: ["chill"],
    bpmMin: 60,
    bpmMax: 80,
    feel: "Classic slow soul. Deep, warm, and emotionally resonant. Space is as important as the notes.",
    exampleTracks: [
      { title: "A Change is Gonna Come", artist: "Sam Cooke", bpm: 62 },
      { title: "I'd Rather Go Blind", artist: "Etta James", bpm: 58 },
    ],
    tempoTips: [
      "A live drummer with brushes instead of sticks at 65 BPM creates an irreplaceable warmth",
      "Let the bass guitar breathe — long whole notes and half notes at this tempo say more than fast runs",
      "Record in a room with natural reverb (tile bathroom, stairwell) for authentic vintage soul ambience",
    ],
  },
  {
    id: "soul-mid",
    genres: ["soul", "r-and-b"],
    energyLevels: ["mid", "hype"],
    bpmMin: 90,
    bpmMax: 120,
    feel: "Upbeat soul and funk-adjacent soul. Shoulder-rolling, joyful groove.",
    exampleTracks: [
      { title: "Respect", artist: "Aretha Franklin", bpm: 115 },
      { title: "Think", artist: "Aretha Franklin", bpm: 140 },
      { title: "Superstition", artist: "Stevie Wonder", bpm: 100 },
    ],
    tempoTips: [
      "A tight, live drum kit with a punchy snare is essential at upbeat soul tempos — no samples",
      "A brass section stab on the offbeat (the 'and' of beat 2) locks in the groove at 100+ BPM",
      "Funk-influenced soul benefits from a guitar playing muted 1/16th note rhythms ('chicken pickin')",
    ],
  },
];
