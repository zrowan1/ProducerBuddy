import Link from "next/link";
import type { LucideIcon } from "lucide-react";

interface ToolCardProps {
  title: string;
  description: string;
  href: string;
  Icon: LucideIcon;
  accentColor?: "violet" | "cyan" | "amber";
}

const colorMap = {
  violet: {
    bg: "bg-accent-violet/10",
    icon: "text-accent-violet",
    border: "hover:border-accent-violet/50",
    gradient: "group-hover:from-accent-violet/5",
  },
  cyan: {
    bg: "bg-cyan-500/10",
    icon: "text-accent-cyan",
    border: "hover:border-cyan-500/50",
    gradient: "group-hover:from-cyan-500/5",
  },
  amber: {
    bg: "bg-amber-500/10",
    icon: "text-accent-amber",
    border: "hover:border-amber-500/50",
    gradient: "group-hover:from-amber-500/5",
  },
};

export default function ToolCard({
  title,
  description,
  href,
  Icon,
  accentColor = "violet",
}: ToolCardProps) {
  const colors = colorMap[accentColor];

  return (
    <Link href={href} className="group block">
      <div
        className={`relative h-full bg-surface border border-border rounded-2xl p-6 transition-all duration-200 ${colors.border} hover:translate-y-[-2px] hover:shadow-lg hover:shadow-black/30`}
      >
        <div className={`inline-flex p-3 rounded-xl ${colors.bg} mb-4`}>
          <Icon className={`w-6 h-6 ${colors.icon}`} />
        </div>
        <h2 className="text-lg font-bold text-text-primary mb-2 group-hover:text-white transition-colors">
          {title}
        </h2>
        <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
        <div className={`mt-4 flex items-center gap-1 text-sm font-medium ${colors.icon}`}>
          Open tool
          <svg
            className="w-4 h-4 transition-transform group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
