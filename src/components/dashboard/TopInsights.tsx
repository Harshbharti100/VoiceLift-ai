interface Props {
  feedback: any[];
}

export default function TopInsights({
  feedback,
}: Props) {
  const lowRatings =
    feedback.filter(
      (f) =>
        f.rating <= 2
    ).length;

  const highRatings =
    feedback.filter(
      (f) =>
        f.rating >= 4
    ).length;

  return (
    <div className="bg-white rounded-2xl p-6">

      <h3 className="font-semibold mb-4">
        Quick Insights
      </h3>

      <ul className="space-y-3">

        <li>
          ⭐ High Ratings:
          {" "}
          {highRatings}
        </li>

        <li>
          ⚠️ Low Ratings:
          {" "}
          {lowRatings}
        </li>

        <li>
          💬 Total Reviews:
          {" "}
          {feedback.length}
        </li>

      </ul>

    </div>
  );
}