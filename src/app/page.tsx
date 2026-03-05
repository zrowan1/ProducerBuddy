import ToolCard from "@/components/ui/ToolCard";
import { Music2, Gauge, Sliders } from "lucide-react";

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
          Chord progressions, BPM guides, and sound design tips — curated for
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

      {/* Subtle bottom note */}
      <div className="mt-16 pt-8 border-t border-border">
        <p className="text-text-muted text-sm">
          All data is curated and offline — no AI, no API calls, instant results.
          Covers indie rock, bedroom pop, hip-hop, trap, rap, pop, R&amp;B, and soul.
        </p>
      </div>
    </div>
  );
}
