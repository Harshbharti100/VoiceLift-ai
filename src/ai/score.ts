export function calculateBusinessScore(
  total: number,
  positive: number,
  negative: number,
  averageRating: number
) {
  let score = 50;

  // Rating (0–30 points)
  score += averageRating * 6;

  // Positive feedback (0–15 points)
  if (total > 0) {
    score += (positive / total) * 15;
  }

  // Negative feedback penalty (0–15 points)
  if (total > 0) {
    score -= (negative / total) * 15;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}