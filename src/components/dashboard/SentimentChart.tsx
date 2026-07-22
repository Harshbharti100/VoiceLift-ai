"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Props {
  positive: number;
  negative: number;
  neutral: number;
}

export default function SentimentChart({
  positive,
  negative,
  neutral,
}: Props) {
  const data = [
    {
      name: "Positive",
      value: positive,
    },
    {
      name: "Negative",
      value: negative,
    },
    {
      name: "Neutral",
      value: neutral,
    },
  ];

  return (
    <div className="bg-white rounded-2xl p-6">

      <h3 className="font-semibold mb-6">
        Sentiment Distribution
      </h3>

      <div className="h-80">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              outerRadius={100}
            >
              <Cell />
              <Cell />
              <Cell />
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
}