interface ResultCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function ResultCard({ children, className = "" }: ResultCardProps) {
  return (
    <div
      className={`bg-surface border border-border rounded-xl p-6 transition-colors hover:border-accent-violet/30 ${className}`}
    >
      {children}
    </div>
  );
}
