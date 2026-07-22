interface Props {
  reviews: any[];
}

export default function RecentReviews({
  reviews,
}: Props) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6">

      <h2 className="text-xl font-bold">

        Recent Reviews

      </h2>

      <div className="space-y-5 mt-6">

        {reviews.slice(0, 5).map((review) => (
          <div
            key={review.id}
            className="border-b pb-4"
          >
            <div className="flex justify-between">

              <strong>

                {review.customer_name}

              </strong>

              <span>

                ⭐ {review.rating}

              </span>

            </div>

            <p className="text-slate-500 mt-2">

              {review.text_feedback}

            </p>

          </div>
        ))}

      </div>

    </div>
  );
}