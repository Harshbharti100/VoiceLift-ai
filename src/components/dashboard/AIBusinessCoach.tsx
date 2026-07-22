"use client";

import Card from "@/components/ui/Card";
import { calculateBusinessScore } from "@/ai/score";
import { getHealthStatus } from "@/ai/businessHealth";
import { getRecommendations } from "@/ai/recommendations";
import { generateSummary } from "@/ai/summary";

interface Props {
  analytics: any;
}

export default function AIBusinessCoach({
  analytics,
}: Props) {
  const score = calculateBusinessScore(
    analytics.total,
    analytics.positive,
    analytics.negative,
    Number(analytics.avgRating)
  );

  const health = getHealthStatus(score);

  const recommendations =
    getRecommendations(analytics);

  const summary =
    generateSummary(analytics);

  return (
    <Card className="p-8">

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-bold">
            AI Business Coach
          </h2>

          <p className="mt-2 text-slate-500">
            Personalized insights based on customer feedback.
          </p>
        </div>

        <div className="text-right">
          <div className="text-4xl font-bold">
            {score}/100
          </div>

          <div className="mt-2 rounded-full bg-slate-100 px-3 py-1 text-sm font-medium">
            {health.label}
          </div>
        </div>

      </div>

      <div className="mt-8">

        <h3 className="font-semibold">
          Business Summary
        </h3>

        <p className="mt-2 text-slate-600">
          {summary}
        </p>

      </div>

      <div className="mt-8">

        <h3 className="font-semibold">
          Priority Actions
        </h3>

        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-600">
          {recommendations.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

      </div>

    </Card>
  );
}