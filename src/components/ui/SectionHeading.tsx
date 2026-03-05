interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  gradient?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  gradient = false,
}: SectionHeadingProps) {
  return (
    <div className="mb-6">
      <h1
        className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
          gradient
            ? "bg-gradient-to-r from-accent-violet to-accent-cyan bg-clip-text text-transparent"
            : "text-text-primary"
        }`}
      >
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 text-text-secondary text-base">{subtitle}</p>
      )}
    </div>
  );
}
