export function getHealthStatus(score: number) {
  if (score >= 90)
    return {
      label: "Excellent",
      color: "emerald",
    };

  if (score >= 75)
    return {
      label: "Good",
      color: "indigo",
    };

  if (score >= 60)
    return {
      label: "Average",
      color: "amber",
    };

  return {
    label: "Needs Attention",
    color: "red",
  };
}