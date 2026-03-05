import type { SampleChopEntry } from "./types";

export const sampleChopEntries: SampleChopEntry[] = [
  // --- Straight Chops ---
  {
    id: "straight-chops-hip-hop",
    genres: ["hip-hop", "rap"],
    chopStyle: "straight-chops",
    headline: "Straight Chops for Boom-Bap Hip-Hop",
    intro:
      "Classic boom-bap production is built on tight, rhythmic sample chops — short slices of a break or soul record hit with precision and attitude. The goal is to make the chops feel like a live performance, not a pasted loop.",
    tips: [
      {
        tip: "Find the transient peaks in your sample (kick, snare, hat hits) and chop exactly on the attack — tight chops with zero pre-roll give you maximum punch.",
        logicProNote: "In Quick Sampler, use 'Slice' mode and set Sensitivity to around 50–65% to auto-detect transients. Manually fine-tune any slices that misfire.",
      },
      {
        tip: "Don't quantise your chops to 100% — old soul and funk records had swing and drift baked in. A little deviation is what makes the beat breathe.",
        logicProNote: "In the Piano Roll, select your chop MIDI notes and apply 75–85% Quantize Strength in the quantise panel to keep some natural feel.",
      },
      {
        tip: "Layer the chopped sample with a programmed kick and snare rather than relying on the sample's own drum sound — you get the texture of the sample without muddiness.",
        logicProNote: "Use a Channel EQ to high-pass the sample around 200–300 Hz to remove competing low end, then layer your own 808 or kick below it.",
      },
      {
        tip: "Chop a 2-bar break into 8 or 16 slices, then rearrange the order to create a new groove that doesn't loop obviously.",
        logicProNote: "In the Sampler, map each slice to a different MIDI note across a keyboard. Draw your own note pattern in the Piano Roll to sequence the chops.",
      },
      {
        tip: "Add a short release time (10–30 ms) on each slice to let chops breathe without overlapping — this prevents flamming when chops hit in quick succession.",
        logicProNote: "In Quick Sampler's AMP section, set Release to 0.01–0.03 seconds. Use the Gate mode to cut the sample exactly when the MIDI note ends.",
      },
    ],
  },
  {
    id: "straight-chops-soul",
    genres: ["soul", "r-and-b"],
    chopStyle: "straight-chops",
    headline: "Straight Chops for Soul & R&B Sampling",
    intro:
      "Soul and R&B samples often contain lush chord stabs, organ hits, and horn sections that reward careful chopping. The aim is to capture the energy of a live band in tight, musical slices.",
    tips: [
      {
        tip: "Identify the harmonic content of each slice before committing — chop on chord changes, not just rhythmic transients, so each slice is harmonically intact.",
        logicProNote: "Use Logic Pro's built-in tuner while auditioning slices in Quick Sampler to confirm the pitch of each chop.",
      },
      {
        tip: "Crossfade the start and end of each slice by 2–5 ms to eliminate clicks from abrupt cuts into sustained notes.",
        logicProNote: "In Quick Sampler's Zone tab, set the Fade In and Fade Out to 2–5 ms. This is critical for organ and strings samples.",
      },
      {
        tip: "Re-pitch slices up or down in semitone steps to create melodic sequences from a single chopped source — this is the soul flip technique.",
        logicProNote: "Draw MIDI notes at different pitches in the Piano Roll; Quick Sampler will repitch the slice chromatically. C3 = original pitch in most samplers.",
      },
      {
        tip: "Low-pass filter warm soul samples at around 8–10 kHz for a vintage vinyl texture — remove harshness while keeping warmth.",
        logicProNote: "Insert Channel EQ post-sampler. Apply a high shelf cut of -3 to -5 dB at 8 kHz, and roll off below 60 Hz with a high-pass.",
      },
      {
        tip: "Use a very short reverb (pre-delay 0 ms, decay 0.4–0.8 s) to glue chops together and give them a sense of playing in the same room.",
        logicProNote: "Use Logic Pro's ChromaVerb set to 'Chamber' style with a very short decay. Apply it as a send on a bus at around -12 to -8 dB wet.",
      },
    ],
  },
  {
    id: "straight-chops-trap",
    genres: ["trap", "rap"],
    chopStyle: "straight-chops",
    headline: "Straight Chops for Trap & Dark Rap",
    intro:
      "Trap sample chops are typically darker, more atmospheric — pulling from orchestral strings, eerie keys, or classic soul records. The chops are often sparser and more dramatic than boom-bap.",
    tips: [
      {
        tip: "Chop on the tail of notes rather than the attack for a reversed-swell effect — the sample fades in rather than punching.",
        logicProNote: "In Quick Sampler, reverse the slice using the Reverse button in the Zone section. Adjust the start point to capture the natural decay.",
      },
      {
        tip: "Use longer slice lengths (1–2 bars) rather than 16th-note chops — trap sample flips often feature long, atmospheric loops rather than rhythmic shredding.",
        logicProNote: "Set your Quick Sampler to Loop mode with a simple 2-bar slice. Use a long release (500 ms – 1 second) to let the sample breathe.",
      },
      {
        tip: "Saturate your chops slightly to add grit and density — raw samples can sound too clean for dark trap productions.",
        logicProNote: "Insert Vintage VHS or Tape Delay (with very little delay, just the saturation) after the sampler. Drive it until you hear subtle harmonics.",
      },
      {
        tip: "Detune chops by -10 to -20 cents for a heavier, more menacing feel without obviously pitching them down a semitone.",
        logicProNote: "In Quick Sampler's Zone tab, set the Tune parameter to -10 to -20 cents. Alternatively, use Pitch Shifter with a very small amount.",
      },
      {
        tip: "Layer a pitched 808 bass note on the root pitch of each chop to give the sample harmonic weight and sub-bass presence.",
        logicProNote: "Identify the root note of the chop using Logic Pro's tuner. Draw an 808 MIDI note at that pitch in a separate software instrument track.",
      },
    ],
  },

  // --- Pitched Flip ---
  {
    id: "pitched-flip-hip-hop",
    genres: ["hip-hop", "soul", "r-and-b"],
    chopStyle: "pitched-flip",
    headline: "Pitched Flips for Neo-Soul & Hip-Hop",
    intro:
      "A pitched flip takes a sample and uses it as a melodic instrument — repitching slices to play musical phrases that didn't exist in the original recording. This is the technique behind many of the most iconic hip-hop beats.",
    tips: [
      {
        tip: "Find the root pitch of your sample first. Load a single slice into a sampler and play it up and down the keyboard to find which keys sound in tune with a reference chord.",
        logicProNote: "In Quick Sampler, enable 'Root Key' display in the Zone section. Play the slice at different MIDI notes and use Logic Pro's tuner to find where it sits naturally.",
      },
      {
        tip: "Slice a melodic chord or instrument hit and repitch it up and down a pentatonic or minor scale to build a melody from a single source.",
        logicProNote: "Map a single slice to a key zone spanning 2 octaves in the Sampler. Draw a melodic MIDI phrase in the Piano Roll using notes from a minor pentatonic scale.",
      },
      {
        tip: "Don't pitch samples more than ±5 semitones before quality degrades audibly — if you need larger intervals, use a different portion of the sample as the source.",
        logicProNote: "For larger pitch shifts, use Logic Pro's Flex Pitch on an audio region instead of the sampler. Flex Pitch handles large intervals more cleanly.",
      },
      {
        tip: "Stack the same slice pitched up an octave (and lowered in volume by 6 dB) for a thicker, more harmonically rich tone.",
        logicProNote: "Duplicate the Quick Sampler instrument track, set the duplicate to play one octave up (all MIDI notes +12). Lower its volume to -6 dB in the mixer.",
      },
      {
        tip: "Add vibrato to held notes using the modulation wheel or a slow LFO on pitch — mimics the human expression in the original recording.",
        logicProNote: "In Quick Sampler's modulation section, route an LFO (sine wave, Rate: 3–5 Hz, Depth: small) to pitch for a subtle vibrato on sustained notes.",
      },
    ],
  },
  {
    id: "pitched-flip-bedroom-pop",
    genres: ["bedroom-pop", "indie-rock", "pop"],
    chopStyle: "pitched-flip",
    headline: "Pitched Flips for Bedroom Pop & Indie",
    intro:
      "Bedroom pop pitched flips often come from vinyl records, cassette tapes, or even found sounds. The aim is a lo-fi, dreamy texture that feels handmade and nostalgic.",
    tips: [
      {
        tip: "Sample vinyl crackle or room ambience and pitch it across a keyboard — low pitches create subtle bass texture, high pitches create ethereal shimmer.",
        logicProNote: "Load room noise into Quick Sampler in Classic mode. Pitch low notes to around C1–C2 for a subtle sub-noise texture under your kick drum.",
      },
      {
        tip: "Use a cassette-tape recording of piano or guitar and flip it melodically — the natural saturation and wow/flutter from the tape gives it immediate warmth.",
        logicProNote: "After loading the flip into Quick Sampler, insert Vintage VHS before the sampler's output to replicate tape characteristics.",
      },
      {
        tip: "Detune the entire flip by -12 to -25 cents for a 'warped vinyl' feel — sounds like the record player is slightly slow.",
        logicProNote: "In Quick Sampler's Zone settings, set Global Tune to -12 to -25 cents. This subtle detuning is a hallmark of lo-fi bedroom pop production.",
      },
      {
        tip: "Layer a pitched sample with a simple synth pad in the same key — the sample provides texture and the synth provides harmonic definition.",
        logicProNote: "Use ES2 or Retro Synth alongside your Quick Sampler instrument. Match the pad's attack and release to the sample's envelope for cohesion.",
      },
      {
        tip: "Chop a vocal sample and repitch it to create a wordless melody — the formant shifting gives it an alien, dreamlike quality.",
        logicProNote: "In Quick Sampler, enable Formant Shift. As you pitch the vocal slice up and down, adjust the formant to keep it sounding natural (+0 to +0.5 for upward shifts).",
      },
    ],
  },

  // --- Filtered Loop ---
  {
    id: "filtered-loop-hip-hop",
    genres: ["hip-hop", "soul", "rap"],
    chopStyle: "filtered-loop",
    headline: "Filtered Loops for Lo-Fi & Jazz Rap",
    intro:
      "A filtered loop takes an uncut sample and sculpts it with EQ and filters — removing frequencies to create space, add warmth, or create a sense of movement. This technique is foundational to lo-fi hip-hop.",
    tips: [
      {
        tip: "High-pass filter the sample at 150–300 Hz to remove muddiness from the kick and bass in the original recording — this creates space for your own drums and 808s.",
        logicProNote: "Insert Channel EQ on your sample audio track. Set a high-pass filter at 200 Hz with a steep slope (24 dB/oct) to clean the low end.",
      },
      {
        tip: "Low-pass filter the sample at 8–12 kHz and reduce the high shelf to emulate vinyl degradation — this is the cornerstone of lo-fi aesthetics.",
        logicProNote: "In Channel EQ, add a high shelf at 8 kHz with -4 to -6 dB reduction. Then roll off sharply above 12 kHz to cut any harsh digital brightness.",
      },
      {
        tip: "Automate a low-pass filter cutoff to open and close with the song structure — closed in the verse, open in the chorus creates a classic DJ filter sweep effect.",
        logicProNote: "Add an Autofilter plugin after the sampler. Set it to Low Pass mode, then automate the Cutoff parameter in Logic Pro's automation lanes.",
      },
      {
        tip: "Add subtle bit-crushing or sample rate reduction to a filtered loop for a retro, MPC-style texture.",
        logicProNote: "Insert Bitcrusher after your EQ chain. Set Sample Rate to 22050 Hz and Resolution to 12 bits for a classic early sampler sound.",
      },
      {
        tip: "Compress the filtered loop with a high ratio (8:1) and slow attack (30–50 ms) to give it a pumping feel that grooves with the kick.",
        logicProNote: "Insert Vintage VCA compressor on the sample track. Set Attack to 35 ms, Release to auto, Ratio to 8:1, and dial in 4–6 dB of gain reduction.",
      },
    ],
  },
  {
    id: "filtered-loop-trap",
    genres: ["trap", "r-and-b", "pop"],
    chopStyle: "filtered-loop",
    headline: "Filtered Loops for Trap & Dark R&B",
    intro:
      "Dark trap and R&B often feature slow, filtered loops with heavy reverb and atmospheric processing. The goal is to turn a clear recording into something haunting and cinematic.",
    tips: [
      {
        tip: "Slow your sample down by 50% (half-speed) before filtering — lower pitches and longer transients give a more ominous texture for dark trap beats.",
        logicProNote: "In Logic Pro, right-click your audio region and choose 'Transpose > -12 semitones' or use Flex Time to stretch it to double the length.",
      },
      {
        tip: "Apply a band-pass filter to isolate just the midrange (500 Hz – 3 kHz) of a sample for a muffled, lo-fi phone-speaker effect.",
        logicProNote: "In Channel EQ, combine a high-pass at 500 Hz and a low-pass at 3 kHz to create a narrow band. This emulates a lo-fi telephone or radio filter.",
      },
      {
        tip: "Add a long stereo reverb to the filtered loop to push it deep into the background — let the reverb tail extend 3–5 seconds for maximum atmosphere.",
        logicProNote: "Send the filtered loop to a reverb bus using ChromaVerb or Space Designer. Set Dry/Wet to 100% wet on the send and blend with the fader.",
      },
      {
        tip: "Use a notch filter to carve out the fundamental frequency of an interfering instrument in the original sample (e.g. kick drum at 60 Hz, snare at 200 Hz).",
        logicProNote: "In Channel EQ, right-click a band and set it to 'Notch' mode. Find the offending frequency by ear and apply a narrow, deep cut (Q: 5–8, Gain: -12 dB).",
      },
      {
        tip: "Introduce stereo width on the filtered loop using a mid-side EQ — boost the high-mids in the side channel to add air and space.",
        logicProNote: "In Channel EQ, click the M/S button. Boost the side channel at 3–5 kHz by +3 dB for subtle widening without touching the mono low end.",
      },
    ],
  },

  // --- Time Stretch ---
  {
    id: "time-stretch-hip-hop",
    genres: ["hip-hop", "soul", "r-and-b"],
    chopStyle: "time-stretch",
    headline: "Time-Stretching Samples for Hip-Hop & Soul",
    intro:
      "Time-stretching lets you change the tempo of a sample without changing its pitch — critical for matching samples to your project BPM. Done well, it's invisible; done poorly, it creates unwanted artefacts.",
    tips: [
      {
        tip: "Stretch samples by no more than ±15% from the original tempo to avoid obvious artefacts — if your target BPM is far from the source, consider pitching down instead.",
        logicProNote: "In Logic Pro, enable Flex Time on your audio track (Track header > Flex mode). Use Rhythmic Flex mode for drum loops and Monophonic for vocals.",
      },
      {
        tip: "Use Rhythmic Flex mode for loops with strong transients (breaks, drum loops) — it slices on transients and stretches the gaps rather than the attacks.",
        logicProNote: "Set Flex Mode to 'Rhythmic' in the track header dropdown. Logic Pro will automatically detect transients and place flex markers at each hit.",
      },
      {
        tip: "For melodic or harmonic samples (keys, strings, vocal pads), use Polyphonic or Tempophone Flex modes — these preserve pitch better for complex harmonic content.",
        logicProNote: "Use 'Polyphonic' Flex mode for chords and pads. Tempophone mode adds a lo-fi, granular quality that can be musically interesting if used intentionally.",
      },
      {
        tip: "Stretch a sample very slowly (200–400%) for an ambient, granular texture — the artefacts become part of the sound.",
        logicProNote: "In Logic Pro's Speed Editor (right-click the region > Speed > Adjust Region Length and Time Stretch), drag the right edge to 3–4× the original length.",
      },
      {
        tip: "After stretching, apply subtle transient shaping to tighten any blurred attacks — time-stretching softens transients, especially in drum loops.",
        logicProNote: "Insert Transient Designer after your stretched audio. Increase the Attack parameter by +3 to +6 dB to restore punch lost during the stretch.",
      },
    ],
  },
  {
    id: "time-stretch-bedroom-pop",
    genres: ["bedroom-pop", "indie-rock", "pop"],
    chopStyle: "time-stretch",
    headline: "Time-Stretching for Bedroom Pop & Indie",
    intro:
      "Bedroom pop embraces the texture of time-stretching artefacts as an aesthetic choice. Slowed-down, warped samples are a hallmark of the genre — from dreamy pads to lo-fi guitar loops.",
    tips: [
      {
        tip: "Stretch a guitar loop by 150–200% and layer it with a dry version to create a lush, layered bed of texture with both clarity and movement.",
        logicProNote: "Duplicate the audio region onto a second track. Apply heavy stretch to one copy (set it to 2× length) and blend both at different levels for depth.",
      },
      {
        tip: "Use extreme time-stretching artefacts intentionally — the digital 'smearing' creates a dreamy, otherworldly texture loved in bedroom pop and shoegaze.",
        logicProNote: "Use Tempophone Flex mode for maximum artefacts. Grain Size parameter (if available) controls the granular texture — smaller grain = more smear.",
      },
      {
        tip: "Pitch-shift a short sample down one octave and then time-stretch it back up to its original length for a thick, slowed texture that retains timing.",
        logicProNote: "First use Pitch Shifter to drop by -12 semitones. Then use Flex Time (Speed Editor) to stretch it back to the original length at the new pitch.",
      },
      {
        tip: "Layer time-stretched room ambience or field recordings under your chord progression — at extreme stretch, these become harmonic drones.",
        logicProNote: "Load a room tone or outdoor recording. Stretch it to 8–16 bars in the Speed Editor. It will become a slow-moving atmospheric pad with no recognisable source.",
      },
      {
        tip: "Automate the playback speed of a stretched loop across a section — gradually slow it down for a dreamlike deceleration effect.",
        logicProNote: "Use Logic Pro's 'Speed Ramp' in the Speed Editor to draw gradual tempo changes within a region. Combine with a slow low-pass filter close for maximum drama.",
      },
    ],
  },
];
