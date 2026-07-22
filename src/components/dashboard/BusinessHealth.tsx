import Card from "@/components/ui/Card";

export default function BusinessHealth() {
  return (
    <Card className="p-8">

      <h2 className="text-xl font-semibold">

        Business Health

      </h2>

      <p className="text-slate-500 mt-2">

        Based on recent customer feedback.

      </p>

      <div className="mt-6 flex items-center justify-between">

        <div>

          <p className="text-5xl font-bold">

            87

          </p>

          <p className="text-slate-500">

            Overall Score

          </p>

        </div>

        <div className="bg-emerald-100 text-emerald-700 rounded-full px-4 py-2 text-sm font-medium">

          Excellent

        </div>

      </div>

    </Card>
  );
}