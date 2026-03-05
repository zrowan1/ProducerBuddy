import type { SoundDesignEntry } from "@/data/types";
import ResultCard from "@/components/ui/ResultCard";
import TipItem from "./TipItem";

interface TipsListProps {
  data: SoundDesignEntry;
}

export default function TipsList({ data }: TipsListProps) {
  return (
    <ResultCard>
      <h3 className="font-bold text-text-primary text-base mb-1">
        {data.headline}
      </h3>
      <p className="text-text-secondary text-sm leading-relaxed mb-5">
        {data.intro}
      </p>
      <ol className="space-y-4">
        {data.tips.map((tip, i) => (
          <TipItem key={i} tip={tip} index={i} />
        ))}
      </ol>
    </ResultCard>
  );
}
