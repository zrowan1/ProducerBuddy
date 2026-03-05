import ToolCard from "@/components/ui/ToolCard";
import { Music2, Gauge, Sliders, Piano, Scissors, Drum, Bookmark } from "lucide-react";

const tools = [
  {
    title: "Chord Progressions",
    description:
      "Find chord progressions by genre and mood. See Roman numerals, chord qualities, example songs, and production notes.",
    href: "/chords",
    Icon: Music2,
    accentColor: "violet" as const,
  },
  {
    title: "BPM Guide",
    description:
      "Get BPM ranges for any genre and energy level, with a visual tempo meter, famous track references, and tempo tips.",
    href: "/bpm",
    Icon: Gauge,
    accentColor: "cyan" as const,
  },
  {
    title: "Sound Design Tips",
    description:
      "Actionable tips for guitar tone, vocal recording, drum sounds, and synth textures — with Logic Pro-specific guidance.",
    href: "/sound-design",
    Icon: Sliders,
    accentColor: "amber" as const,
  },
  {
    title: "Key & Scale Finder",
    description:
      "Enter a root note and scale type to get the full scale, diatonic chords, mood context, and Logic Pro production tips.",
    href: "/key-scale",
    Icon: Piano,
    accentColor: "emerald" as const,
  },
  {
    title: "Sample Chop Guide",
    description:
      "Genre-specific techniques for chopping, pitching, filtering, and stretching samples — with Logic Pro Sampler workflows.",
    href: "/sample-chop",
    Icon: Scissors,
    accentColor: "orange" as const,
  },
  {
    title: "Groove & Swing Guide",
    description:
      "Quantize settings, swing percentages, and step-by-step Logic Pro instructions for the right groove feel.",
    href: "/groove",
    Icon: Drum,
    accentColor: "fuchsia" as const,
  },
];

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      {/* Hero */}
      <div className="mb-14 max-w-2xl">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
          <span className="bg-gradient-to-r from-accent-violet via-violet-300 to-accent-cyan bg-clip-text text-transparent">
            Your production toolkit.
          </span>
          <br />
          <span className="text-text-primary">Fast answers, no noise.</span>
        </h1>
        <p className="text-text-secondary text-lg leading-relaxed">
          Chord progressions, BPM guides, sound design tips, scales, sample chops, and groove settings — curated for
          indie rock, bedroom pop, hip-hop, trap, R&amp;B, and soul producers.
          Built for Logic Pro. Open it, find your answer, make your music.
        </p>
      </div>

      {/* Tool Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((tool) => (
          <ToolCard key={tool.href} {...tool} />
        ))}
      </div>

      {/* Saved Favourites link */}
      <div className="mt-8">
        <a
          href="/favourites"
          className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-secondary transition-colors"
        >
          <Bookmark size={14} />
          View saved favourites
        </a>
      </div>

      {/* Subtle bottom note */}
      <div className="mt-12 pt-8 border-t border-border">
        <p className="text-text-muted text-sm">
          All data is curated and offline — no AI, no API calls, instant results.
          Covers indie rock, bedroom pop, hip-hop, trap, rap, pop, R&amp;B, and soul.
        </p>
      </div>
    </div>
  );
}
