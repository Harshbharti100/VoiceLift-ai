import Card from "@/components/ui/Card";

interface Props {
  title: string;
  value: string;
  change: string;
}

export default function KPICard({
  title,
  value,
  change,
}: Props) {
  return (
    <Card className="p-6">

      <p className="text-sm text-slate-500">

        {title}

      </p>

      <h2 className="text-3xl font-bold mt-2">

        {value}

      </h2>

      <p className="mt-4 text-sm text-emerald-600">

        {change}

      </p>

    </Card>
  );
}