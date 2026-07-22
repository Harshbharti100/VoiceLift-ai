import Card from "@/components/ui/Card";

interface Props {
  score: number;
}

export default function GrowthCard({
  score,
}: Props) {
  return (
    <Card className="p-8">

      <p className="text-sm text-slate-500">
        Business Growth Score
      </p>

      <h2 className="mt-3 text-5xl font-bold">
        {score}%
      </h2>

      <p className="mt-4 text-emerald-600">
        Your business is showing
        healthy customer engagement.
      </p>

    </Card>
  );
}