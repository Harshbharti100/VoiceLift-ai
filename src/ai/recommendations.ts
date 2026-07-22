interface Analytics {
  total: number;
  positive: number;
  negative: number;
  avgRating: number;
}

export function getRecommendations(
  analytics: Analytics
) {
  const list: string[] = [];

  if (analytics.avgRating < 4) {
    list.push(
      "Improve customer service quality to increase average ratings."
    );
  }

  if (analytics.negative > 5) {
    list.push(
      "Respond to recent negative feedback within 24 hours."
    );
  }

  if (
    analytics.total > 0 &&
    analytics.positive / analytics.total > 0.8
  ) {
    list.push(
      "Encourage satisfied customers to leave Google reviews."
    );
  }

  if (analytics.total < 20) {
    list.push(
      "Collect more feedback by displaying your QR code prominently."
    );
  }

  if (list.length === 0) {
    list.push(
      "Your business is performing well. Continue monitoring customer feedback regularly."
    );
  }

  return list;
}