import type { GrooveEntry } from "./types";

export const grooveEntries: GrooveEntry[] = [
  // --- Straight ---
  {
    id: "straight-trap",
    genres: ["trap", "rap"],
    feel: "straight",
    headline: "Straight Grid for Trap & Dark Rap",
    quantizeNote: "1/16",
    description:
      "Trap is built on precision. The hi-hats, 808s, and snares lock tightly to a straight 1/16 grid with no swing — giving the beat its mechanical, relentless energy. Any 'feel' comes from velocity variation and ghost notes, not timing drift.",
    logicProSettings: [
      "Set project quantize to 1/16 (Q menu in top bar).",
      "In the Piano Roll, select all MIDI notes and apply 100% quantize strength.",
      "For hi-hat rolls (1/32 or 1/64), ensure Quantize is set to the smallest subdivision used.",
      "Use velocity variation for the hi-hats: alternate between 80–100 and 40–60 velocity for open/closed hats to add dynamics without timing variation.",
      "For 808 slides, use two overlapping MIDI notes with portamento (glide) enabled in your 808 instrument — the slide happens at the exact quantized position.",
    ],
    exampleTracks: [
      { title: "Antidote", artist: "Travis Scott" },
      { title: "Bad and Boujee", artist: "Migos" },
      { title: "Mask Off", artist: "Future" },
    ],
    tips: [
      "Straight grid with velocity variation is the key to trap feel — the rhythm is mechanical but the dynamics are human.",
      "Program hi-hat rolls at 1/32 or 1/64 on the straight grid to create the illusion of speed without abandoning precision.",
      "Leave deliberate rhythmic gaps (rests) in the hi-hat pattern — the space is as important as the hits.",
      "Layer a second hi-hat at a slightly different pitch or with a subtle chorus/detune to add stereo width while staying on the grid.",
    ],
  },
  {
    id: "straight-pop",
    genres: ["pop", "r-and-b"],
    feel: "straight",
    headline: "Straight Grid for Modern Pop & R&B",
    quantizeNote: "1/16",
    description:
      "Modern pop and commercial R&B locks everything to a tight straight grid for maximum radio clarity and impact. Clean, punchy, and precise — every kick and snare is perfectly aligned for translation on any playback system.",
    logicProSettings: [
      "Set quantize to 1/16 in the Piano Roll Q menu.",
      "Apply 100% quantize to kick, snare, and bass MIDI. Apply 90% to melodic elements to keep a tiny bit of natural feel.",
      "Use Logic Pro's Smart Quantize only if the original performance has swing you want to preserve — otherwise use standard quantize.",
      "Set your kick drum's attack to minimum (0 ms) so it cuts through the mix with maximum transient impact on the grid.",
      "Use MIDI region loop lock (Cmd+L) to prevent accidental shifts of your core rhythm parts.",
    ],
    exampleTracks: [
      { title: "Blinding Lights", artist: "The Weeknd" },
      { title: "As It Was", artist: "Harry Styles" },
      { title: "Stay", artist: "The Kid LAROI & Justin Bieber" },
    ],
    tips: [
      "Tight quantize on the low end (kick + bass) is essential for sub-bass translation on club systems — even 5 ms of drift causes phase issues at volume.",
      "Allow slightly looser quantize (85–90%) on hi-hats and percussion to preserve the live feel without affecting the rhythmic foundation.",
      "Use beat repetition fills (copy-pasted bar segments) to create call-and-response patterns that maintain the rigid grid across sections.",
      "A straight-grid snare with velocity variation (hit 1: 100 vel, hit 2: 90 vel, ghost notes: 40 vel) sounds live without timing drift.",
    ],
  },
  {
    id: "straight-indie",
    genres: ["indie-rock", "bedroom-pop"],
    feel: "straight",
    headline: "Straight Grid for Indie & Bedroom Pop (Programmed Drums)",
    quantizeNote: "1/8",
    description:
      "When programming drums for indie or bedroom pop without a live drummer, a straight grid at 1/8th notes gives a clean, driving feel. Apply light quantize to keep the human element intact.",
    logicProSettings: [
      "Set quantize to 1/8 for the main kick and snare parts.",
      "Apply only 70–80% quantize strength to preserve recorded feel — this is critical for programmed indie drums.",
      "Use Drummer track in Logic Pro's 'Electronic' or 'Songwriter' category and adjust the Feel knob left (more straight) if starting from a groove template.",
      "Apply a small amount of negative groove offset (-5 to -10 ticks) to the snare to give it a slightly ahead-of-the-beat feel that drives the tempo forward.",
      "For hi-hats, keep them at 1/8 with slight velocity variation — alternate between 85 and 70 velocity for a natural up-down strum pattern.",
    ],
    exampleTracks: [
      { title: "Electric Feel", artist: "MGMT" },
      { title: "Reptilia", artist: "The Strokes" },
      { title: "Motion Sickness", artist: "Phoebe Bridgers" },
    ],
    tips: [
      "Partial quantize (70–80%) on a straight 1/8 grid gives you the cleanliness of programming with the feel of a live performance.",
      "Don't quantize every element equally — kick and snare tighter, hi-hats slightly looser, percussion the loosest.",
      "Adding slight timing variation to the snare (±10 ms) makes a programmed beat feel live without obviously swinging.",
      "Ghost notes at low velocity (20–40) on the snare between beats 2 and 4 add dynamics and a drummer-like sensibility.",
    ],
  },

  // --- Swing ---
  {
    id: "swing-hip-hop",
    genres: ["hip-hop", "rap", "soul"],
    feel: "swing",
    headline: "Swing for Boom-Bap & Classic Hip-Hop",
    quantizeNote: "1/16",
    swingPercentage: "54–62%",
    description:
      "Classic hip-hop swing moves every second 1/16th note slightly late — creating the laid-back, head-nodding feel of boom-bap. The sweet spot is 54–62% swing; below 50% is straight, above 66% becomes a shuffle.",
    logicProSettings: [
      "In the Piano Roll, select all MIDI notes and open the quantize panel (Q dropdown).",
      "Set quantize to 1/16 Swing and choose Q-Swing percentage in the inspector — start at 55% and adjust by ear.",
      "Alternatively, apply MPC-style swing using Logic Pro's Groove Track: set a Drummer or MIDI region as the groove master and apply its feel to other tracks.",
      "Apply swing mainly to hi-hats and percussion — kick and snare often stay closer to the straight grid for clarity.",
      "Use the Groove pool (Edit > Groove Templates) to capture the swing feel from a reference MIDI region and apply it globally.",
    ],
    exampleTracks: [
      { title: "N.Y. State of Mind", artist: "Nas" },
      { title: "Shook Ones Pt. II", artist: "Mobb Deep" },
      { title: "C.R.E.A.M.", artist: "Wu-Tang Clan" },
    ],
    tips: [
      "Swing works best when applied selectively — hi-hats and percussion swing while kick and snare stay relatively straight.",
      "The magic of boom-bap swing is subtle: 55–58% sounds like a live drummer; 62%+ starts to feel obviously syncopated.",
      "Try applying swing to your sample chops as well as the programmed drums — consistent swing across all elements makes a beat cohesive.",
      "Use a real break (sampled drum loop) with its own natural swing as the foundation, then program on top — the break's groove becomes your template.",
    ],
  },
  {
    id: "swing-soul",
    genres: ["soul", "r-and-b"],
    feel: "swing",
    headline: "Swing for Soul & Neo-Soul R&B",
    quantizeNote: "1/16",
    swingPercentage: "52–58%",
    description:
      "Soul and neo-soul swing is lighter and more subtle than hip-hop swing — closer to 52–58% — mimicking the natural groove of a live drummer playing with a rhythm section. It's the feel of D'Angelo, Erykah Badu, and Lauryn Hill.",
    logicProSettings: [
      "Set Piano Roll quantize to 1/16 Swing at 52–55% to start.",
      "Apply the swing globally via a Groove Track: designate your main drum MIDI region as the groove master.",
      "Apply 80% groove conforming to bass and keyboard parts so they subtly follow the swing without being completely locked.",
      "For vocal MIDI (if using a synth melody as a guide), apply even less swing conformance (40–50%) to let it float above the groove.",
      "Use Logic Pro's Drummer (in Soul/R&B style) and adjust the Feel slider slightly right of center for a natural swing foundation.",
    ],
    exampleTracks: [
      { title: "Untitled 02", artist: "D'Angelo" },
      { title: "On & On", artist: "Erykah Badu" },
      { title: "Ex-Factor", artist: "Lauryn Hill" },
    ],
    tips: [
      "Soul swing should feel like a suggestion, not a rule — aim for a groove that's just a little behind the beat.",
      "The bass guitar and kick drum should share the same groove template; when they lock together, everything else can float above.",
      "Swing applied to the offbeat hi-hats in a soul groove is what gives it the 'skipping' feel — emphasise those swung 16ths with slightly higher velocity.",
      "Layer a real played hi-hat recording (even a shaker) over your programmed groove to add organic variation that no quantize can replicate.",
    ],
  },
  {
    id: "swing-bedroom-pop",
    genres: ["bedroom-pop", "indie-rock"],
    feel: "swing",
    headline: "Light Swing for Bedroom Pop & Lo-Fi",
    quantizeNote: "1/8",
    swingPercentage: "52–56%",
    description:
      "Bedroom pop and lo-fi often use very light swing at the 1/8th note level — mimicking a live drummer or a classic drum machine like the LinnDrum or Roland TR-707. The result is a subtle lilt that feels human and warm.",
    logicProSettings: [
      "Set quantize to 1/8 Swing in the Piano Roll.",
      "Apply 52–54% swing — this is barely perceptible but adds organic warmth.",
      "Import a classic drum machine MIDI pattern (LinnDrum, TR-808) into Logic Pro; these often have pre-programmed swing baked into the pattern.",
      "Use the Vintage Beats library in Logic Pro's Drummer for era-appropriate swing templates.",
      "Apply the groove from a single drum track to all other MIDI regions using the Groove Track feature (right-click track header > Use as Groove Track).",
    ],
    exampleTracks: [
      { title: "Coffee for Your Head", artist: "Powfu" },
      { title: "death bed", artist: "Powfu ft. beabadoobee" },
      { title: "Bloom", artist: "The Paper Kites" },
    ],
    tips: [
      "1/8th swing at low percentages (52–55%) is the secret sauce of countless lo-fi and bedroom pop beats — it's subtle but transformative.",
      "Combine 1/8th swing on the main groove with straight-quantized melodic elements for an interesting tension between locked and loose.",
      "A drum machine with light swing (like the MPC60's signature 16-level swing) is distinct from software swing — sample a classic machine for authenticity.",
      "Add a vinyl crackle sample at very low volume under your swung drum beat to tie the organic feel together.",
    ],
  },

  // --- Shuffle ---
  {
    id: "shuffle-soul",
    genres: ["soul", "r-and-b", "indie-rock"],
    feel: "shuffle",
    headline: "Shuffle Feel for Soul, Blues & Rock",
    quantizeNote: "1/8 triplet",
    swingPercentage: "66–75%",
    description:
      "A shuffle pushes swing to its logical extreme — placing offbeats in a triplet feel (66%+). The result is an unmistakable loping groove that drives blues, classic soul, and certain rock styles. Think 'da-da-DUM, da-da-DUM'.",
    logicProSettings: [
      "Set the Piano Roll quantize to '1/8 Triplet' — this snaps offbeats to the triplet subdivision.",
      "Alternatively, set to 1/8 Swing and push the percentage to 66–70% to approximate a shuffle.",
      "Use the 'Shuffle' setting in Logic Pro's Groove Track if using Drummer — it applies triplet-based feel globally.",
      "For the kick pattern, place kicks on beats 1 and 3 (straight) while hi-hats play on the triplet offbeats.",
      "Velocity-accent the 'and' of beat 2 (the second triplet of beat 2) for the characteristic shuffle emphasis.",
    ],
    exampleTracks: [
      { title: "Fool to Cry", artist: "The Rolling Stones" },
      { title: "Superstition", artist: "Stevie Wonder" },
      { title: "Pride and Joy", artist: "Stevie Ray Vaughan" },
    ],
    tips: [
      "A true shuffle is triplet-based — every pair of 8th notes becomes a triplet with the first note doubled. This is 66.6% swing.",
      "Shuffle works best with a clear kick on beats 1 and 3 to anchor the triplet feel — without this anchor, shuffle can feel unmoored.",
      "Blues shuffle often has the bass guitar playing a repeating low-note pattern on 1/8 triplets that locks with the drum groove.",
      "Apply shuffle only to drums and bass for maximum effect — let melodic instruments float across the triplet feel for a sophisticated sound.",
    ],
  },

  // --- Humanized ---
  {
    id: "humanized-indie",
    genres: ["indie-rock", "bedroom-pop", "pop"],
    feel: "humanized",
    headline: "Humanized Feel for Indie & Live-Sounding Production",
    quantizeNote: "1/16",
    description:
      "Humanization adds controlled randomness to perfectly quantized MIDI — subtle timing, velocity, and sometimes pitch variations that make programmed parts feel like they were played by a person. Essential for indie, pop, and any genre that aims for a live aesthetic.",
    logicProSettings: [
      "Select all MIDI notes in the Piano Roll and open the Region Inspector.",
      "Set Quantize Strength to 60–75% — this pulls notes toward the grid without locking them completely.",
      "Use the Humanize function: MIDI > Other > Humanize. Set Velocity range to ±10, Timing to ±10 ticks for subtle variation.",
      "For drums, use Logic Pro's Drummer track — in the Beat Preset area, adjust the Feel knob to the right for more natural variation.",
      "Apply different quantize strengths per instrument: kick/snare 90%, hi-hats 75%, melodic parts 60% for a natural hierarchy.",
    ],
    exampleTracks: [
      { title: "Do I Wanna Know?", artist: "Arctic Monkeys" },
      { title: "Sweater Weather", artist: "The Neighbourhood" },
      { title: "Passionfruit", artist: "Drake" },
    ],
    tips: [
      "Humanization is about control — too little and it sounds robotic, too much and it sounds sloppy. ±10 ms timing variation is a good starting point.",
      "Velocity humanization is as important as timing: uniform velocities immediately signal that something was programmed. Aim for ±8–15 velocity variation.",
      "Delay individual tracks by small amounts (-5 to +15 ms) to simulate the natural timing differences between musicians in a band.",
      "The snare should land ever-so-slightly behind the beat (5–10 ms late) for a relaxed, human feel — ahead of the beat sounds rushed.",
    ],
  },
  {
    id: "humanized-hip-hop",
    genres: ["hip-hop", "soul", "r-and-b"],
    feel: "humanized",
    headline: "Humanized Groove for Lo-Fi Hip-Hop & Jazz Rap",
    quantizeNote: "1/16",
    description:
      "Lo-fi hip-hop and jazz rap embrace imperfect timing as an aesthetic — the slight drift of a tired drummer, the wavering of a cassette, the weight of a beat that breathes rather than clicks. Controlled dehumanization of quantize is your toolkit.",
    logicProSettings: [
      "Reduce quantize strength to 50–65% for the main hi-hat and percussion pattern.",
      "Use the Groove Track feature: drag a real-played MIDI performance (or sampled drum loop's MIDI equivalent) as the groove master to apply its timing to all other tracks.",
      "Introduce pitch variation of ±5 cents on melodic MIDI instruments using Logic Pro's MIDI region randomize (Region Inspector > Velocity/Pitch).",
      "For sampled material, apply subtle Flex Time manual corrections rather than quantize — move individual slices by ear rather than grid.",
      "Add a very subtle chorus effect (Rate: 0.2 Hz, Depth: 5%) to a piano or keys part to simulate the slight pitch wavering of an old keyboard.",
    ],
    exampleTracks: [
      { title: "Nujabes - Feather", artist: "Nujabes ft. Cise Starr" },
      { title: "Midnight Marauders", artist: "A Tribe Called Quest" },
      { title: "The Light", artist: "Common" },
    ],
    tips: [
      "The lo-fi aesthetic is essentially controlled imperfection — every element of 'drift' should be intentional, not accidental.",
      "Lower the quantize strength on hi-hats to 50–55% for the most noticeable effect — they drift the most in real drumming.",
      "Use a real piano recording (even a simple one-take chord stab) rather than a quantised MIDI instrument — the natural timing imperfections are instant lo-fi.",
      "Tape wobble (via Vintage VHS plugin at low amounts) adds subtle pitch variation that no MIDI humanize parameter can replicate.",
    ],
  },
];
