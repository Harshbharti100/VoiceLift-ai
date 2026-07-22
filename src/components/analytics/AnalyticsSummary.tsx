import Card from "@/components/ui/Card";

interface Props {
  total: number;
  positive: number;
  negative: number;
}

export default function AnalyticsSummary({
  total,
  positive,
  negative,
}: Props) {
  return (
    <Card className="p-8">

      <h2 className="text-xl font-bold">
        Analytics Summary
      </h2>

      <div className="mt-6 space-y-4">

        <div className="flex justify-between">

          <span>Total Reviews</span>

          <strong>{total}</strong>

        </div>

        <div className="flex justify-between">

          <span>Positive</span>

          <strong>{positive}</strong>

        </div>

        <div className="flex justify-between">

          <span>Negative</span>

          <strong>{negative}</strong>

        </div>

      </div>

    </Card>
  );
}