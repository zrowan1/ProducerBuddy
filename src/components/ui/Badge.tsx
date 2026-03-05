interface BadgeProps {
  text: string;
  variant?: "default" | "accent" | "warm" | "cyan";
}

const variantStyles = {
  default: "bg-surface-elevated text-text-secondary border border-border",
  accent: "bg-accent-violet/20 text-accent-violet border border-accent-violet/30",
  warm: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
  cyan: "bg-cyan-500/20 text-accent-cyan border border-cyan-500/30",
};

export default function Badge({ text, variant = "default" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variantStyles[variant]}`}
    >
      {text}
    </span>
  );
}
