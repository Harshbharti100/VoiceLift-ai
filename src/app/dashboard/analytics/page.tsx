"use client";

import Header from "@/components/dashboard/Header";
import { useBusiness } from "@/hooks/useBusiness";
import { getFeedbackByBusiness } from "@/services/feedback";
import { calculateAnalytics } from "@/utils/analytics";
import SentimentChart from "@/components/dashboard/SentimentChart";
import RatingChart from "@/components/dashboard/RatingChart";
import { useEffect, useState } from "react";
import {
  TrendingUp,
  MessageSquare,
  Star,
  Smile,
} from "lucide-react";

export default function AnalyticsPage() {
  const { business } = useBusiness();

  const [feedback, setFeedback] = useState<any[]>([]);

  useEffect(() => {
    if (business) {
      loadFeedback();
    }
  }, [business]);

  async function loadFeedback() {
    const result = await getFeedbackByBusiness(
      business.id
    );

    setFeedback(result.data || []);
  }

  if (!business) {
    return <div className="p-10">Loading...</div>;
  }

  const analytics = calculateAnalytics(feedback);

  const satisfaction =
    analytics.total === 0
      ? 0
      : Math.round(
          (analytics.positive / analytics.total) * 100
        );

  return (
    <>
      <Header title="Analytics" />

      <div className="mx-auto max-w-7xl space-y-8 p-8">

        <div>

          <h2 className="text-3xl font-bold">
            Business Analytics
          </h2>

          <p className="mt-2 text-slate-500">
            Understand customer satisfaction and
            business performance.
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          <AnalyticsCard
            title="Customer Satisfaction"
            value={`${satisfaction}%`}
            icon={<Smile size={26} />}
          />

          <AnalyticsCard
            title="Average Rating"
            value={Number(analytics.avgRating).toFixed(1)}
            icon={<Star size={26} />}
          />

          <AnalyticsCard
            title="Total Reviews"
            value={analytics.total}
            icon={<MessageSquare size={26} />}
          />

          <AnalyticsCard
            title="Growth"
            value="+12%"
            icon={<TrendingUp size={26} />}
          />

        </div>

        <div className="grid gap-8 xl:grid-cols-2">

          <div className="rounded-3xl border bg-white p-6 shadow-sm">

            <h3 className="mb-6 text-xl font-semibold">
              Sentiment Analysis
            </h3>

            <SentimentChart
              positive={analytics.positive}
              negative={analytics.negative}
              neutral={analytics.neutral}
            />

          </div>

          <div className="rounded-3xl border bg-white p-6 shadow-sm">

            <h3 className="mb-6 text-xl font-semibold">
              Rating Distribution
            </h3>

            <RatingChart feedback={feedback} />

          </div>

        </div>

        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-indigo-700 p-8 text-white">

          <h2 className="text-2xl font-bold">
            AI Business Summary
          </h2>

          <p className="mt-5 leading-8 text-indigo-100">
            Your business is maintaining a customer
            satisfaction score of {satisfaction}%.
            Continue encouraging satisfied customers to
            leave voice reviews and focus on resolving
            negative feedback quickly to improve your
            overall rating.
          </p>

        </div>

      </div>
    </>
  );
}

function AnalyticsCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border bg-white p-7 shadow-sm transition hover:shadow-lg">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-slate-500">
            {title}
          </p>

          <h3 className="mt-4 text-4xl font-bold">
            {value}
          </h3>

        </div>

        <div className="rounded-2xl bg-indigo-100 p-4 text-indigo-600">

          {icon}

        </div>

      </div>

    </div>
  );
}