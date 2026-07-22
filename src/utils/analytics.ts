export function calculateAnalytics(
  feedback: any[]
) {
  const total =
    feedback.length;

  const positive =
    feedback.filter(
      (f) =>
        f.sentiment ===
        "Positive"
    ).length;

  const negative =
    feedback.filter(
      (f) =>
        f.sentiment ===
        "Negative"
    ).length;

  const neutral =
    feedback.filter(
      (f) =>
        f.sentiment ===
        "Neutral"
    ).length;

  const avgRating =
    total === 0
      ? 0
      : feedback.reduce(
          (sum, item) => sum + item.rating,
          0
        ) / total;

  return {
    total,
    positive,
    negative,
    neutral,
    avgRating,
  };
}