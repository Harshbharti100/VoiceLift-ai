"use client";

import { useEffect, useState } from "react";
import Header from "@/components/dashboard/Header";
import { useBusiness } from "@/hooks/useBusiness";
import { getFeedbackByBusiness } from "@/services/feedback";
import {
  Star,
  Mic,
  MessageSquare,
  Calendar,
} from "lucide-react";

export default function ReviewsPage() {
  const { business } = useBusiness();

  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    if (business) {
      loadReviews();
    }
  }, [business]);

  async function loadReviews() {
    const result = await getFeedbackByBusiness(
      business.id
    );

    setReviews(result.data || []);
  }

  if (!business) {
    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }

  return (
    <>
      <Header title="Customer Reviews" />

      <div className="mx-auto max-w-7xl space-y-8 p-8">

        {/* Page Header */}

        <div>

          <h2 className="text-3xl font-bold text-slate-900">
            Customer Reviews
          </h2>

          <p className="mt-2 text-slate-500">
            View every voice and text review submitted by
            your customers.
          </p>

        </div>

        {reviews.length === 0 ? (

          <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-24 text-center">

            <MessageSquare
              className="mx-auto text-slate-300"
              size={60}
            />

            <h3 className="mt-6 text-2xl font-semibold">
              No Reviews Yet
            </h3>

            <p className="mt-3 text-slate-500">
              Share your QR code with customers to begin
              collecting feedback.
            </p>

          </div>

        ) : (

          <div className="grid gap-6">

            {reviews.map((review) => (

              <div
                key={review.id}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-xl"
              >

                {/* Top Row */}

                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

                  <div>

                    <h3 className="text-xl font-semibold text-slate-900">
                      {review.customer_name || "Anonymous Customer"}
                    </h3>

                    <div className="mt-2 flex flex-wrap gap-3">

                      <span className="rounded-full bg-indigo-100 px-4 py-1 text-sm font-medium text-indigo-700">

                        {review.feedback_type === "voice" ? (
                          <span className="flex items-center gap-2">

                            <Mic size={15} />

                            Voice Review

                          </span>
                        ) : (
                          <span className="flex items-center gap-2">

                            <MessageSquare size={15} />

                            Text Review

                          </span>
                        )}

                      </span>

                      <span
                        className={`rounded-full px-4 py-1 text-sm font-medium ${
                          review.sentiment === "positive"
                            ? "bg-green-100 text-green-700"
                            : review.sentiment === "negative"
                            ? "bg-red-100 text-red-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {review.sentiment}
                      </span>

                    </div>

                  </div>

                  <div className="flex items-center gap-2">

                    {Array.from({
                      length: review.rating || 0,
                    }).map((_, index) => (
                      <Star
                        key={index}
                        size={18}
                        className="fill-yellow-400 text-yellow-400"
                      />
                    ))}

                  </div>

                </div>

                {/* Review */}

                <div className="mt-7 rounded-2xl bg-slate-50 p-5">

                  <p className="leading-8 text-slate-700">

                    {review.text_feedback ||
                      "No written feedback provided."}

                  </p>

                </div>

                {/* Voice */}

                {review.voice_url && (

                  <div className="mt-6">

                    <audio
                      controls
                      className="w-full"
                    >
                      <source
                        src={review.voice_url}
                      />
                    </audio>

                  </div>

                )}

                {/* Footer */}

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">

                  <div className="flex items-center gap-2 text-sm text-slate-500">

                    <Calendar size={16} />

                    {review.created_at
                      ? new Date(
                          review.created_at
                        ).toLocaleDateString()
                      : "Recently"}

                  </div>

                  <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600">

                    Rating: {review.rating}/5

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </>
  );
}