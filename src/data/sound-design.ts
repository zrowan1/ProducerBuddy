import type { SoundDesignEntry } from "./types";

export const soundDesignEntries: SoundDesignEntry[] = [
  // ── GUITAR TONE ─────────────────────────────────────────────────────────────
  {
    id: "guitar-bedroom-pop",
    category: "guitar-tone",
    genres: ["bedroom-pop", "indie-rock"],
    headline: "Lo-fi Guitar Tone for Bedroom Pop",
    intro:
      "Bedroom pop guitar sits in a warm, slightly degraded space — not pristine, not distorted. It sounds like it was recorded on a budget, on purpose.",
    tips: [
      {
        tip: "Record direct into your audio interface at low gain, then apply amp simulation after recording so you can adjust the tone non-destructively.",
        logicProNote:
          "Use Amp Designer → British Clean preset. Set Gain to 15%, Treble at 55%, Bass at 65%. Add a light room reverb.",
      },
      {
        tip: "Add gentle tape saturation to round off the top end and add warmth. This is the single biggest difference between a sterile and a warm guitar sound.",
        logicProNote:
          "Insert the Vintage VHS plugin on the guitar channel. Keep Drive under 25%, Tone at 50%. It adds just enough grit.",
      },
      {
        tip: "Cut frequencies around 2–4kHz with a narrow EQ band to remove harshness from the microphone or interface preamp.",
        logicProNote:
          "Use Channel EQ. Bell cut at 3kHz, Q of 1.5, about -3dB. Sweep to find your harshest frequency.",
      },
      {
        tip: "Record two slightly different takes — one with a pick, one fingerpicked. Pan them 35L and 35R. The slight timbral difference creates a rich, wide stereo image.",
      },
      {
        tip: "Add a subtle tremolo effect at 4–6 Hz for a dreamy, vintage sound. Keep the depth low (under 30%) so it's felt more than heard.",
        logicProNote:
          "Use the Tremolo plugin in Logic. Rate: 4.5 Hz, Depth: 20%. Sync to the track tempo for a rhythmic wobble.",
      },
    ],
  },
  {
    id: "guitar-indie-rock",
    category: "guitar-tone",
    genres: ["indie-rock"],
    headline: "Indie Rock Guitar: Jangly vs. Driving",
    intro:
      "Indie rock guitar tone ranges from the bright, chiming jangle of The Smiths to the thick, driven roar of Arctic Monkeys. The key is controlled, purposeful distortion.",
    tips: [
      {
        tip: "For a jangly clean tone, use a semi-hollow or single-coil guitar into a clean amp. Boost the treble and cut the bass on the amp — the jangle comes from the guitar ringing, not the amp driving.",
        logicProNote:
          "Amp Designer → Vintage British preset at low gain. Add a short stereo delay (1/8th note) panned slightly to each side.",
      },
      {
        tip: "For a driven tone, use a light overdrive pedal into a slightly pushed amp rather than high distortion. The amp speaker's natural compression is what makes rock guitar sound alive.",
        logicProNote:
          "Pedalboard → add Tube Screamer (Drive: 40%, Tone: 55%, Level: 60%). Then route into Amp Designer British Stack at Gain 45%.",
      },
      {
        tip: "Double the guitar part: record twice, same performance, and pan one 50L and one 50R. Never use stereo widening plugins on guitar — actual double-tracking sounds completely different.",
      },
      {
        tip: "Add a slapback delay (80–120ms, single repeat, no feedback) for a vintage garage rock texture that doesn't clutter the mix.",
        logicProNote:
          "Use Tape Delay in Logic. Set Time to about 100ms (not tempo-synced), Feedback to 5%, Wet to 18%.",
      },
      {
        tip: "High-pass the guitar at 100–120Hz to remove the rumble of the low-end. Guitar doesn't need to live below 100Hz — that's the bass's domain.",
        logicProNote:
          "Channel EQ → Enable the High Pass filter, set to 100Hz, Q of 0.7 (gentle slope).",
      },
    ],
  },
  {
    id: "guitar-pop",
    category: "guitar-tone",
    genres: ["pop", "r-and-b"],
    headline: "Clean Pop & R&B Guitar Tone",
    intro:
      "Pop and R&B guitar sits polished and in the mix — never fighting the synths or vocals. Think rhythmic, percussive, and bright.",
    tips: [
      {
        tip: "Use palm-muted chord stabs on the offbeats for a percussive, funky rhythm guitar part. Mute with the palm of your picking hand right at the bridge saddles.",
        logicProNote:
          "A clean tone through Amp Designer → American Bright preset. Treble at 70%, Mid at 50%, Bass at 40%.",
      },
      {
        tip: "A wah pedal swept slowly through a clean chord stab adds movement and expression without being distracting.",
        logicProNote:
          "Pedalboard → add the Wah pedal. Control it via automation in Logic (automate the Pedal parameter) for consistent, repeatable results.",
      },
      {
        tip: "Pan guitar parts to 30–50% rather than hard left/right in pop mixes — leaving the center clear for vocals and bass.",
      },
      {
        tip: "Use a compressor on the guitar with a slower attack (30–50ms) to let the initial transient through, then compress the sustain. This makes the strum sound present without being harsh.",
        logicProNote:
          "Vintage VCA compressor → Attack 35ms, Release 200ms, Ratio 3:1. Listen for the 'breathing' effect — that's the compression working.",
      },
    ],
  },
  {
    id: "guitar-soul",
    category: "guitar-tone",
    genres: ["soul", "r-and-b"],
    headline: "Classic Soul Guitar Texture",
    intro:
      "Soul guitar is all about feel, not flash. Think Curtis Mayfield's delicate fingerpicking or the funky Muscle Shoals rhythm guitar — supportive, warm, and perfectly placed.",
    tips: [
      {
        tip: "Play chord voicings high on the neck (7th fret and above) to stay out of the way of the piano and bass. Soul guitar rarely plays open-position chords.",
      },
      {
        tip: "A capo at the 5th or 7th fret allows you to play open-position shapes in higher registers. The open strings ring naturally and sound more airy.",
      },
      {
        tip: "For a Muscle Shoals-style clean rhythm tone: semi-hollow guitar, neck pickup, slight reverb, no effects. The magic is in the performance, not the processing.",
        logicProNote:
          "Amp Designer → Small Tweed preset. Volume: 55%, Tone: 50%. Add a short room reverb (0.6s decay, 15% wet).",
      },
      {
        tip: "Add a very gentle chorus effect (Rate: 0.3 Hz, Depth: 15%) to make a clean guitar sound slightly larger and more vintage — similar to old tape flutter.",
        logicProNote:
          "Use the Chorus plugin. Rate: 0.3 Hz, Depth: 15%, Mix: 30%. Subtle is the key word.",
      },
    ],
  },

  // ── VOCAL RECORDING ─────────────────────────────────────────────────────────
  {
    id: "vocal-hip-hop",
    category: "vocal-recording",
    genres: ["hip-hop", "trap", "rap"],
    headline: "Rap Vocal Recording & Processing",
    intro:
      "Rap vocals need clarity, weight in the low-mids for presence, and tight de-essing. The most important factor is room treatment — recording space matters more than the microphone.",
    tips: [
      {
        tip: "Record in the corner of a room with blankets hung on the walls behind and to each side of you. Absorb reflections before they happen — don't rely on plugins to fix a bad room.",
      },
      {
        tip: "Keep the microphone 6–8 inches from your mouth. Closer adds low-end proximity effect which muds up the vocal, especially on condenser mics.",
      },
      {
        tip: "Set your interface gain so that the loudest part of your rap peaks around -12dBFS. Headroom protects against clipping and gives your compressor room to work.",
        logicProNote:
          "Watch the input meter in Logic's recording window. Green is good, touching yellow is fine, red is never okay.",
      },
      {
        tip: "Compress the vocal first, then EQ. Compressor tames dynamics, then EQ shapes tone on a more consistent signal. Ratio of 4:1, fast attack (5–10ms), medium release (150ms) as a starting point.",
        logicProNote:
          "Use the Vintage VCA compressor → Ratio 4:1, Attack 8ms, Release 150ms, gain-match the output so it sounds equal in level.",
      },
      {
        tip: "De-ess at 6–9kHz on rap vocals. Sibilance (S, T, SH sounds) gets harsh in headphones and through speakers at loud volumes.",
        logicProNote:
          "Insert DeEsser after the compressor. Mode: Wideband, Frequency: 7kHz. Threshold: set it so only the harshest consonants are caught.",
      },
      {
        tip: "Layer a 'double' vocal — record the same bar again and blend it at -8 to -12dB underneath the main vocal. It's barely audible but makes the vocal sound fuller and more confident.",
        logicProNote:
          "Pitch-correct both takes separately in Pitch Correction. They should match pitch but have slightly different timing — don't align them.",
      },
    ],
  },
  {
    id: "vocal-pop",
    category: "vocal-recording",
    genres: ["pop", "r-and-b"],
    headline: "Pop & R&B Vocal Production",
    intro:
      "Pop and R&B vocals should be polished, intimate, and clear. The vocal is the centerpiece of the mix — everything else supports it.",
    tips: [
      {
        tip: "Record several takes of the same section and comp them together — choose the best syllable, word, or phrase from each take. Comping is how professional vocal tracks are built.",
        logicProNote:
          "In Logic, use Track Alternatives or Comp Recording mode (hold down the mouse in the Record button). Record multiple takes, then switch to Comp mode to piece together the best performance.",
      },
      {
        tip: "Pitch correct vocal takes using a combination of manual correction (for obvious notes) and gentle auto correction (for subtle drift). Hard auto-tune is an effect; gentle auto-tune is transparent.",
        logicProNote:
          "Use Pitch Correction plugin. Set Response to 20–30 for transparent correction. For notes that need manual fixing, use Flex Pitch in the audio editor.",
      },
      {
        tip: "Add saturation or 'analog warmth' to a pop vocal to prevent it from sounding too clean and digital.",
        logicProNote:
          "Insert Vintage Tape after compression. Keep the Drive very low (5–15%). Just enough to take the sheen off.",
      },
      {
        tip: "Automate the vocal's volume throughout the song — pull down louder consonants, push up quiet phrases. Volume automation, not just compression, is what makes a vocal sound even.",
        logicProNote:
          "In Logic, press A to show automation. Set to Volume. Draw in subtle dips and rises throughout the vocal performance.",
      },
      {
        tip: "Add reverb on an auxiliary track (not as an insert) so you can blend the wet and dry signal precisely. A plate reverb with 1.5–2s decay is a classic pop vocal reverb.",
        logicProNote:
          "Create an Aux track. Add ChromaVerb → Plate preset. Set Decay to 1.8s, Pre-Delay to 20ms. Send from the vocal to the Aux at -12 to -6dB.",
      },
    ],
  },
  {
    id: "vocal-indie-rock",
    category: "vocal-recording",
    genres: ["indie-rock", "bedroom-pop"],
    headline: "Indie Rock & Bedroom Pop Vocals",
    intro:
      "Indie vocals should feel intimate and real — not overly processed. Small imperfections are part of the character. Room sound, proximity, and a slightly lo-fi texture tell the story.",
    tips: [
      {
        tip: "Sing close to the mic (4–6 inches) into a cardioid condenser. The proximity effect from the cardioid pattern adds low-end warmth that flatters voices in indie and bedroom pop.",
      },
      {
        tip: "Skip heavy pitch correction. Manual fix only the most egregious notes, or use Flex Pitch to nudge, not snap, the pitch. The slight imperfection is the humanity.",
        logicProNote:
          "Flex Pitch in Logic's audio editor. Drag pitch lines to nudge, not to quantize. Leave vibrato natural — don't flatten it.",
      },
      {
        tip: "Add a light telephone or radio EQ effect to a verse vocal to create contrast before an open, full-frequency chorus.",
        logicProNote:
          "Channel EQ on the verse vocal: High Pass at 300Hz, Low Pass at 3.5kHz. Boost around 1–2kHz slightly for the 'lo-fi phone' color.",
      },
      {
        tip: "Record backing vocals close to the mic to get a warm, intimate blend. Stack 3–4 layers of the same part and spread them across the stereo field.",
        logicProNote:
          "Pan backing layers: original at 0, two stacks at 40L and 40R, fourth layer at 70L. All should be EQ'd slightly differently to avoid buildup.",
      },
      {
        tip: "A short room reverb (0.4–0.8s decay) sounds more like a real room than a long hall. Bedroom pop benefits from the feeling of a small, intimate recording space.",
        logicProNote:
          "ChromaVerb in Logic → Room preset. Decay: 0.5s, Pre-Delay: 8ms, Wet: 20%. Keeps the vocal present and close.",
      },
    ],
  },
  {
    id: "vocal-soul",
    category: "vocal-recording",
    genres: ["soul", "r-and-b"],
    headline: "Soulful Vocal Recording",
    intro:
      "Soul vocal recording is about capturing power and nuance simultaneously — the growl, the falsetto, the riffs. The chain is simple; the performance does the work.",
    tips: [
      {
        tip: "Use a large-diaphragm dynamic mic (Shure SM7B style) instead of a condenser for powerful, belted soul vocals. It handles SPL better and naturally softens harshness.",
        logicProNote:
          "If using a condenser, engage the -10dB pad on your interface. Keep the channel EQ's high-pass at 80Hz — nothing lower.",
      },
      {
        tip: "Limit compression on the main vocal to preserve the dynamic range — that's where the power lives. Gentle opto-style compression (2:1 ratio) suits soulful performances.",
        logicProNote:
          "Vintage Opto compressor in Logic. Ratio: 2:1, Attack: 25ms, Release: 300ms. This preserves the natural swell of a belted note.",
      },
      {
        tip: "Add a gospel reverb — a medium plate with slightly high wet mix (30–35%). Soul and gospel vocals often sit 'in' the reverb, not 'in front of' it.",
        logicProNote:
          "Space Designer → Large Church Plate preset. Decay: 2.2s, Pre-Delay: 15ms, Mix: 32%. Send from an Aux.",
      },
      {
        tip: "Record harmonies in full performance takes, not edited snippets. Soul harmony has a timbral consistency within a single sustained breath that editing destroys.",
      },
      {
        tip: "High-pass the backing vocal tracks at 200Hz — the main vocal owns the low-mids. This makes the backing vocals feel bright and airy, perfect for filling the top of the mix.",
      },
    ],
  },

  // ── DRUM SOUNDS ─────────────────────────────────────────────────────────────
  {
    id: "drums-indie-rock",
    category: "drum-sounds",
    genres: ["indie-rock", "bedroom-pop"],
    headline: "Live-Feeling Indie Rock Drum Sounds",
    intro:
      "Indie rock drums should feel like a human played them in a room — even if they're entirely programmed. Imperfection, room sound, and velocity variation are essential.",
    tips: [
      {
        tip: "Use multi-velocity samples and program velocity variations manually on every single hit — especially hi-hats. The number one giveaway of programmed drums is perfectly uniform velocity.",
      },
      {
        tip: "Add a room reverb with a short pre-delay (10–20ms) to simulate a recording environment. This places the drums 'in a space' rather than floating in digital void.",
        logicProNote:
          "Space Designer → Studio Room preset. Decay: 0.8s, Pre-Delay: 15ms, Wet: 25%. Apply to a drum bus, not individual drums.",
      },
      {
        tip: "Layer a vinyl noise sample underneath the kick at -18dB to add subtle texture. Automate it down in louder sections so it only appears during quiet parts.",
        logicProNote:
          "Place a vinyl crackle audio file on its own track. Set to -18dBFS fader. High-pass at 500Hz so it doesn't add rumble.",
      },
      {
        tip: "Sidechain compress the bass guitar to the kick drum so they don't fight in the low end. Fast attack, fast release sidechain — it's transparent but keeps the mix tight.",
        logicProNote:
          "Compressor on the bass track → enable Sidechain → select the kick drum bus as the sidechain source. Attack: 5ms, Release: 80ms, Ratio: 4:1.",
      },
      {
        tip: "Quantize programmed drums to 85–90% grid accuracy, not 100%. That remaining 10–15% of human imprecision is what makes a drum track feel alive versus robotic.",
        logicProNote:
          "Select your MIDI region → Q-Strength in the Quantize inspector. Set to 85% rather than full grid.",
      },
    ],
  },
  {
    id: "drums-hip-hop",
    category: "drum-sounds",
    genres: ["hip-hop", "trap", "rap"],
    headline: "Hip-Hop & Trap Drum Sound Design",
    intro:
      "Hip-hop drums are about punch, weight, and timing. The kick and snare are the statement; everything else (hi-hats, percs) is commentary.",
    tips: [
      {
        tip: "Layer two kick drum samples: a punchy, transient-heavy 808 kick for the attack, and a deep, sub-heavy kick for the low-end body. The blend creates a kick that's felt and heard.",
        logicProNote:
          "Place both kicks on the same MIDI note. Apply Gain on the sub kick to blend — typically the attack kick is 6dB louder than the sub.",
      },
      {
        tip: "Tune your 808 bass drum and bass line to the key of the track. An out-of-tune 808 creates subtle but audible dissonance, especially in headphones.",
        logicProNote:
          "Use the Tuner plugin inline on the 808 channel to check pitch. Or use Pitch Correction to lock it to the correct note.",
      },
      {
        tip: "For trap hi-hats, program velocity in a pattern: high, low, low, mid, high, low... The variation creates groove. Then add random micro-timing nudges of ±3ms.",
        logicProNote:
          "In the Piano Roll, select hi-hat notes and use Humanize function (Edit → Note Velocity → Randomize) to add variation.",
      },
      {
        tip: "Use a clap sample layered with a snare for the classic hip-hop snap. Time-align them exactly — even 5ms of offset between the clap and snare makes the hit feel weak.",
      },
      {
        tip: "Compress the entire drum bus with a slow attack (30ms) and medium release (150ms). This glues the individual drum elements together and adds a sense of the kit being 'in a room'.",
        logicProNote:
          "Place an SSL-style compressor (Vintage VCA) on the Drum Bus. Ratio 2:1, Attack 30ms, Release 150ms. Aim for 2–4dB of gain reduction.",
      },
    ],
  },
  {
    id: "drums-bedroom-pop",
    category: "drum-sounds",
    genres: ["bedroom-pop"],
    headline: "Lo-fi Bedroom Pop Drum Sounds",
    intro:
      "Bedroom pop drums sound like they were recorded by one person with limited gear — because they were. Embrace the lo-fi, bit-crushed, room-sound aesthetic.",
    tips: [
      {
        tip: "Use a cheap-sounding drum machine or sample pack with natural imperfections — imperfect hits, tuned kick drums, and a slightly off snare. 'Perfect' drum samples don't fit this genre.",
      },
      {
        tip: "Reduce the sample rate or bit depth slightly on the drum bus for a lo-fi texture. This recreates the sound of old samplers like the SP-404 or MPC 2000.",
        logicProNote:
          "Insert BitCrusher on the drum bus. Set Resolution to 12 bits, Downsampling to 2x. Use sparingly — it's easy to overdo.",
      },
      {
        tip: "Swing the hi-hat pattern 55–60%. Straight 1/8th note hi-hats sound mechanical; even subtle swing makes them feel human and laid-back.",
        logicProNote:
          "In Logic's Piano Roll, select hi-hat notes and apply Groove Quantize from a reference groove, or use the Swing parameter in the Quantize dropdown.",
      },
      {
        tip: "Add a subtle low-pass filter on the drum bus (cutoff at 8kHz) to make the drums feel like they're heard through walls — intimate and present but not harsh.",
        logicProNote:
          "Channel EQ on the drum bus → Low Pass at 8kHz, Q of 0.7 (gradual rolloff). This takes the air out of the top end.",
      },
    ],
  },
  {
    id: "drums-soul",
    category: "drum-sounds",
    genres: ["soul", "r-and-b"],
    headline: "Classic Soul & R&B Drum Sound",
    intro:
      "Soul drumming sounds like a live drummer in a bright, live room — crack on the snare, warmth in the kick, and ride cymbal ticking through the whole song.",
    tips: [
      {
        tip: "A live drummer with brushes or rods (not full sticks) on a snare creates the perfect vintage soul texture — less attack, more body.",
      },
      {
        tip: "For programmed soul drums, use samples from vintage kits (Ludwig, Rogers) recorded in live rooms. The room is the reverb — don't add artificial reverb to an already-roomy kit.",
        logicProNote:
          "Drummer plugin in Logic → select a Vintage style drummer. Adjust 'Room' knob to taste — keep it natural, not exaggerated.",
      },
      {
        tip: "The snare should have a long, ringy decay in soul music — 0.5–0.8 seconds of ring after the initial crack. Add a touch of a plate reverb with a long pre-delay.",
        logicProNote:
          "Space Designer on the snare send → choose Plate preset. Pre-Delay: 25ms, Decay: 0.6s, Wet: 30%.",
      },
      {
        tip: "A tambourine on beats 2 and 4 (or all 4) is a staple of soul production. Pan it slightly off-center (20R) and add a tiny delay (30ms) to give it space.",
      },
    ],
  },

  // ── SYNTH & KEYS ────────────────────────────────────────────────────────────
  {
    id: "synth-hip-hop",
    category: "synth-keys",
    genres: ["hip-hop", "trap", "r-and-b"],
    headline: "Synth Pads & Melodies for Hip-Hop",
    intro:
      "Hip-hop synths should be memorable, atmospheric, and support the rapper without competing. Think cinematic strings, warm pads, and simple pentatonic lead melodies.",
    tips: [
      {
        tip: "For a melodic hip-hop lead, use a simple sawtooth or soft triangle oscillator through a low-pass filter with a gentle cutoff sweep. Pentatonic minor melodies work in almost every key.",
        logicProNote:
          "ES2 in Logic → Sawtooth oscillator, LP Filter at 60% cutoff, Resonance at 20%, Filter Envelope attack 50ms, decay 400ms.",
      },
      {
        tip: "Layer a sampled vocal chop (1–3 syllables from a soulful vocal) under your pad for richness. Pitch the chop to the key of the beat and filter the top end heavily.",
        logicProNote:
          "Import the sample into the EXS24 (Sampler). Apply a low-pass filter at 1.5kHz and add a slow volume envelope (1s attack) so it swells in under the main chords.",
      },
      {
        tip: "Add a detuned unison voice to your lead synth to make it sound thick and modern. Detune one voice by +7 cents and another by -7 cents.",
        logicProNote:
          "ES2 → enable Unison. Spread: medium, Detune: 7 cents. This immediately thickens a thin lead synth.",
      },
      {
        tip: "Use a short reverb on synth elements (pre-delay 15ms, decay 0.8s) to place them in the same acoustic space as the drums.",
        logicProNote:
          "ChromaVerb → Room preset. Pre-Delay 15ms, Decay 0.8s, Wet 25%. Apply to all synth tracks via an Aux send for cohesion.",
      },
    ],
  },
  {
    id: "synth-bedroom-pop",
    category: "synth-keys",
    genres: ["bedroom-pop", "indie-rock"],
    headline: "Bedroom Pop Keyboard & Synth Textures",
    intro:
      "Bedroom pop synths should feel handmade and warm — a Casio preset, a detuned pad, an out-of-tune vintage keyboard. Lo-fi and organic texture beats polished perfection.",
    tips: [
      {
        tip: "A slightly out-of-tune upright piano or toy keyboard (like a Casio CT-series) played through a cheap preamp gives an authentic bedroom pop aesthetic that no plugin fully replicates.",
        logicProNote:
          "Use Logic's Vintage Electric Piano or Toy Box (Alchemy) → tune the whole instrument down 10–20 cents for a woozy, lo-fi character.",
      },
      {
        tip: "Create a lo-fi pad by taking a string or choir preset and running it through a gentle tape saturation plugin and a low-pass filter (cutoff at 2kHz).",
        logicProNote:
          "Retro Synth in Logic → select a soft string preset. Insert Vintage VHS after it. Set the low-pass cutoff in Retro Synth to 2kHz.",
      },
      {
        tip: "Arpeggiate simple triads at 1/8th note speed for a driving, textured synth part that feels both electronic and melodic.",
        logicProNote:
          "Use Logic's Arpeggiator MIDI plugin. Rate: 1/8, Octave Range: 1, Mode: Up. Play a Cmaj or Am triad — it's immediately musical.",
      },
      {
        tip: "Pitch a synth pad down an octave and add a lot of reverb to create a deep, ambient bed underneath the whole track. Barely audible but felt throughout.",
        logicProNote:
          "Transpose any pad preset -12 semitones (one octave down) in the plug-in settings. Add Space Designer → Large Hall with 40% wet mix.",
      },
    ],
  },
  {
    id: "synth-pop",
    category: "synth-keys",
    genres: ["pop", "indie-rock"],
    headline: "Pop Synth Leads & Pads",
    intro:
      "Pop synths must be ear-catching and memorable — a hook you can hum. The lead synth is often the melody that stays in your head for days.",
    tips: [
      {
        tip: "A supersaw lead (multiple detuned saw oscillators) with a slow attack and a bright, filtered tone is the most commercially successful synth sound of the last 20 years.",
        logicProNote:
          "Retro Synth → Sawtooth wave, enable Chorus at max, Detune: 15 cents. Filter: LP, Cutoff at 70%, Resonance at 15%. Instant radio-ready lead.",
      },
      {
        tip: "Layer a piano under your synth lead at -6dB. The piano attack provides the initial transient; the synth carries the sustain. Together they sound fuller than either alone.",
        logicProNote:
          "Record the lead on a piano track (Steinway preset) and your synth separately. Group them to a summing stack. EQ the piano: boost 3kHz slightly for sparkle.",
      },
      {
        tip: "Add a rhythmic gate effect (tremolo with tempo-synced rate) to a sustained pad for a pumping, modern pop texture.",
        logicProNote:
          "Insert Tremolo on the pad channel. Enable Tempo Sync. Rate: 1/8 or 1/16. Depth: 70–80%. Shape: square for a hard gate; sine for a smooth pulse.",
      },
      {
        tip: "Use a vocoder effect on a synth pad with your own voice to create a hybrid human-machine texture. It's a distinctive sound that immediately elevates a pop production.",
        logicProNote:
          "In Logic, use the EVOC 20 PolySynth → record a sustained chord humming into a mic, route through the vocoder. Adjust Formant Shift for tonal color.",
      },
    ],
  },
  {
    id: "synth-soul",
    category: "synth-keys",
    genres: ["soul", "r-and-b"],
    headline: "Rhodes, Organ & Keys for Soul",
    intro:
      "Soul keyboards are about warmth, chord voicings, and expression. The Rhodes, Wurlitzer, and Hammond B3 are the foundation — each with a distinct character.",
    tips: [
      {
        tip: "A Rhodes electric piano sounds best voiced in the mid-range (F3 to Bb5). Don't play bass lines on a Rhodes — let the bass guitar handle that register.",
        logicProNote:
          "Logic's Vintage Electric Piano → Sparkle Tine preset. Add a gentle chorus (Chorus plugin at 0.4Hz, Depth 20%) and a short spring reverb.",
      },
      {
        tip: "A Hammond B3 organ with rotating Leslie speaker is essential for gospel-influenced soul. Use the 'drawbar' settings to control the harmonic content — pull more 8' and 16' drawbars for warmth.",
        logicProNote:
          "Logic's Vintage B3 organ → set the Rotor speed to Slow for the main body, switch to Fast for the chorus build. Enable the Virtual Tone Cabinet.",
      },
      {
        tip: "Wurlitzer (electric piano) sounds best slightly overdriven. Push the input level so there's just a hint of breakup on the loud notes — this is the classic Stevie Wonder / Doobie Brothers tone.",
        logicProNote:
          "Vintage Electric Piano → Wurlitzer model. Insert the Pedalboard with an Overdrive pedal at 20% drive. Keep it subtle.",
      },
      {
        tip: "For neo-soul, voice your chords with rich extended harmonies (9ths, 11ths, 13ths) using close voicings in the upper register of the piano. These 'color tone' intervals define neo-soul harmony.",
      },
    ],
  },
];
