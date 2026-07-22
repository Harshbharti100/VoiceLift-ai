interface Props {
  recommendations: string[];
}

export default function AIRecommendations({
  recommendations,
}: Props) {
  return (
    <div className="bg-white rounded-2xl shadow p-6">

      <h2 className="text-2xl font-bold mb-4">

        AI Recommendations

      </h2>

      <ul className="space-y-3">

        {recommendations.map((item) => (

          <li
            key={item}
            className="flex gap-3"
          >

            <span>💡</span>

            <span>{item}</span>

          </li>

        ))}

      </ul>

    </div>
  );
}