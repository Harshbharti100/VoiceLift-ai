interface Props {
  total: number;
  positive: number;
  negative: number;
  averageRating: number;
}

export default function Stats({
  total,
  positive,
  negative,
  averageRating,
}: Props) {
  const cards = [
    {
      title: "Total Feedback",
      value: total,
      color: "text-slate-900",
    },
    {
      title: "Positive Reviews",
      value: positive,
      color: "text-green-600",
    },
    {
      title: "Negative Reviews",
      value: negative,
      color: "text-red-500",
    },
    {
      title: "Average Rating",
      value: averageRating.toFixed(1),
      color: "text-indigo-600",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      {cards.map((card) => (

        <div
          key={card.title}
          className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >

          <p className="text-sm text-slate-500">
            {card.title}
          </p>

          <h2
            className={`mt-5 text-5xl font-bold ${card.color}`}
          >
            {card.value}
          </h2>

        </div>

      ))}

    </div>
  );
}