"use client";

import { useEffect, useState } from "react";
import Header from "@/components/dashboard/Header";
import { useBusiness } from "@/hooks/useBusiness";
import { getFeedbackByBusiness } from "@/services/feedback";
import Stats from "@/components/dashboard/Stats";
import AIBusinessCoach from "@/components/dashboard/AIBusinessCoach";
import SentimentChart from "@/components/dashboard/SentimentChart";
import RatingChart from "@/components/dashboard/RatingChart";
import TopInsights from "@/components/dashboard/TopInsights";
import { calculateAnalytics } from "@/utils/analytics";
import LoadingSkeleton from "@/components/ui/LoadingSkeleton";
import WelcomeBanner from "@/components/dashboard/WelcomeBanner";
import WelcomeCard from "@/components/dashboard/WelcomeCard";
import QuickActions from "@/components/dashboard/QuickActions";
import RecentReviews from "@/components/dashboard/RecentReviews";


export default function DashboardPage() {
  const { business } =
    useBusiness();

  const [feedback, setFeedback] =
    useState<any[]>([]);

  useEffect(() => {
    if (business) {
      loadFeedback();
    }
  }, [business]);

  async function loadFeedback() {
    const result =
      await getFeedbackByBusiness(
        business.id
      );

    setFeedback(
      result.data || []
    );
  }

  if (!business) {
  return <LoadingSkeleton />;
}

  const analytics =
    calculateAnalytics(
      feedback
    );

  return (
    <>
      <Header title="Dashboard" />

      <WelcomeCard />

      <WelcomeBanner />

      <div className="mx-auto max-w-7xl space-y-8 p-8">

        <Stats
          total={
            analytics.total
          }
          positive={
            analytics.positive
          }
          negative={
            analytics.negative
          }
          averageRating={Number(
            analytics.avgRating
          )}
        />

        <div className="rounded-3xl border border-indigo-100 bg-gradient-to-r from-indigo-600 to-indigo-700 p-8 text-white">

          <h2 className="text-2xl font-bold">
            Weekly AI Recommendation
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-indigo-100">

            Based on customer feedback this week, reducing service waiting
            time and encouraging satisfied customers to leave voice feedback
            can significantly improve customer satisfaction.

          </p>

        </div>

        <div className="grid gap-8 xl:grid-cols-2">

          <QuickActions />

          <RecentReviews
            reviews={feedback}
          />

        </div>

        <AIBusinessCoach analytics={analytics} />

        <div className="grid gap-8 xl:grid-cols-3">

          <div className="xl:col-span-2">

            <SentimentChart
              positive={analytics.positive}
              negative={analytics.negative}
              neutral={analytics.neutral}
            />

          </div>

          <TopInsights feedback={feedback} />

        </div>

        <div className="mt-8">

          <RatingChart feedback={feedback} />

        </div>

      </div>
    </>
  );
}