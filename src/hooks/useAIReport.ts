import { generateRecommendations } from "@/lib/ai/recommendations";
import { generateSummary } from "@/lib/ai/summary";

export function useAIReport(
  feedback: any[]
) {
  const average =
    feedback.reduce(
      (sum, f) => sum + f.rating,
      0
    ) /
    Math.max(
      feedback.length,
      1
    );

  const recommendation =
    generateRecommendations(
      feedback
    );

  const summary =
    generateSummary(
      feedback.length,
      average,
      recommendation
    );

  return {
    average,
    recommendation,
    summary,
  };
}