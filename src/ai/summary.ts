interface Analytics {
  total: number;
  positive: number;
  negative: number;
  avgRating: number;
}

export function generateSummary(
  analytics: Analytics
) {
  if (analytics.total === 0) {
    return "No customer feedback has been received yet. Share your QR code with customers to begin collecting valuable insights.";
  }

  if (analytics.avgRating >= 4.5) {
    return "Customers are highly satisfied with your business. Focus on maintaining this excellent experience while encouraging more reviews.";
  }

  if (analytics.avgRating >= 4) {
    return "Your business is performing well overall. Address recent concerns promptly to continue improving customer satisfaction.";
  }

  return "Customer satisfaction needs improvement. Prioritize resolving recurring issues and responding to negative feedback.";
}