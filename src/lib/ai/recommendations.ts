interface Feedback {
  rating: number;
  sentiment: string;
  feedback_text?: string;
}

export interface RecommendationResult {
  strengths: string[];
  issues: string[];
  recommendations: string[];
}

export function generateRecommendations(
  feedback: Feedback[]
): RecommendationResult {

  const result: RecommendationResult = {
    strengths: [],
    issues: [],
    recommendations: [],
  };

  const avgRating =
    feedback.reduce(
      (sum, f) => sum + f.rating,
      0
    ) / Math.max(feedback.length, 1);

  if (avgRating >= 4.5) {
    result.strengths.push(
      "Customers consistently rate your business highly."
    );

    result.recommendations.push(
      "Encourage satisfied customers to leave Google reviews."
    );
  }

  if (avgRating < 4) {
    result.issues.push(
      "Overall rating is below expectations."
    );

    result.recommendations.push(
      "Contact dissatisfied customers and resolve recurring issues."
    );
  }

  const negative =
    feedback.filter(
      f => f.sentiment === "negative"
    ).length;

  if (
    negative >
    feedback.length * 0.3
  ) {
    result.issues.push(
      "Negative reviews are increasing."
    );

    result.recommendations.push(
      "Investigate the most common complaints immediately."
    );
  }

  return result;
}