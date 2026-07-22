export function generateReport(
  feedback: any[]
) {
  const total =
    feedback.length;

  const average =
    feedback.reduce(
      (sum, item) =>
        sum + item.rating,
      0
    ) / total;

  const positive =
    feedback.filter(
      f => f.sentiment === "positive"
    ).length;

  const neutral =
    feedback.filter(
      f => f.sentiment === "neutral"
    ).length;

  const negative =
    feedback.filter(
      f => f.sentiment === "negative"
    ).length;

  return {
    average_rating:
      Number(
        average.toFixed(1)
      ),

    positive_reviews:
      positive,

    neutral_reviews:
      neutral,

    negative_reviews:
      negative,
  };
}