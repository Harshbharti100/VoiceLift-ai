import { RecommendationResult } from "./recommendations";

export function generateSummary(
  totalReviews: number,
  averageRating: number,
  recommendation: RecommendationResult
) {
  return `
This week you received ${totalReviews} customer reviews.

Your average rating is ${averageRating.toFixed(
    1
  )} stars.

Strengths:

${recommendation.strengths.join("\n")}

Issues:

${recommendation.issues.join("\n")}

Recommended Actions:

${recommendation.recommendations.join("\n")}
`;
}