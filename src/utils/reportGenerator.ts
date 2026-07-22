import { calculateBusinessScore } from "@/ai/score";
import { generateSummary } from "@/ai/summary";
import { getRecommendations } from "@/ai/recommendations";

export function generateWeeklyReport(
  analytics: any
) {
  const score =
    calculateBusinessScore(
      analytics.total,
      analytics.positive,
      analytics.negative,
      analytics.avgRating
    );

  return {
    score,
    summary:
      generateSummary(
        analytics
      ),
    recommendations:
      getRecommendations(
        analytics
      ),
  };
}