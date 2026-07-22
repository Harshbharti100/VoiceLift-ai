"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Props {
  feedback: any[];
}

export default function RatingChart({
  feedback,
}: Props) {
  const data = [1, 2, 3, 4, 5].map(
    (rating) => ({
      rating: `${rating}★`,
      count:
        feedback.filter(
          (f) =>
            f.rating ===
            rating
        ).length,
    })
  );

  return (
    <div className="bg-white rounded-2xl p-6">

      <h3 className="font-semibold mb-6">
        Rating Distribution
      </h3>

      <div className="h-80">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <BarChart data={data}>
            <XAxis
              dataKey="rating"
            />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="count"
            />
          </BarChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
}