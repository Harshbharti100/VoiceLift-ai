"use client";

import { useEffect, useState } from "react";
import { getBusinessDetails } from "@/services/admin/businessDetails";
import { getBusinessFeedback } from "@/services/admin/businessAnalytics";
import { calculateAnalytics } from "@/utils/analytics";

export default function BusinessDetails({
  params,
}: {
  params: {
    id: string;
  };
}) {

  const [business, setBusiness] =
    useState<any>();

  const [feedback, setFeedback] =
  useState<any[]>([]);

  useEffect(() => {

    load();

  }, []);

  async function load() {

    const result =
      await getBusinessDetails(
        params.id
      );

    setBusiness(result.data);

    if (result.data) {
      const reviews =
        await getBusinessFeedback(
          result.data.id
        );

      setFeedback(reviews.data || []);
    }

  }

  if (!business)
    return (
      <div className="p-10">

        Loading...

      </div>
    );

    const analytics =
    calculateAnalytics(
      feedback
    );

  return (

    <div className="p-10 space-y-8">

      <div>

        <h1 className="text-4xl font-bold">

          {business.business_name}

        </h1>

        <p className="text-slate-500">

          Business Overview

        </p>

      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        <div className="bg-white rounded-3xl border p-6">

          <h2 className="font-bold text-xl">
            Owner
          </h2>

          <p className="mt-4">
            {business.owner_name}
          </p>

          <p>
            {business.email}
          </p>

          <p>
            {business.phone}
          </p>

        </div>

        <div className="bg-white rounded-3xl border p-6">

          <h2 className="font-bold text-xl">
            Subscription
          </h2>

          <p className="mt-4">
            Status:
            <strong> {business.payment_status}</strong>
          </p>

          <p>
            Trial Ends:
          </p>

          <p>
            {new Date(
              business.subscription_end_date
            ).toLocaleDateString()}
          </p>

        </div>

      </div>

      <div className="bg-white rounded-3xl border p-8">

        <h2 className="text-2xl font-bold">
          Business Information
        </h2>

        <div className="grid md:grid-cols-2 gap-8 mt-8">

          <div>

            <label className="font-medium">
              Business Type
            </label>

            <input
              readOnly
              value={business.business_type}
              className="w-full mt-2 border rounded-xl p-3"
            />

          </div>

          <div>

            <label className="font-medium">
              Slug
            </label>

            <input
              readOnly
              value={business.slug}
              className="w-full mt-2 border rounded-xl p-3"
            />

          </div>

        </div>

      </div>

      <div className="bg-white rounded-3xl border p-8">

        <h2 className="text-2xl font-bold">
          Quick Actions
        </h2>

        <div className="grid md:grid-cols-3 gap-5 mt-8">

          <button
            type="button"
            className="rounded-xl bg-indigo-600 py-3 text-white"
          >
            View Feedback
          </button>

          <button
            type="button"
            className="rounded-xl border py-3"
          >
            Download Report
          </button>

          <button
            type="button"
            className="rounded-xl border border-red-500 text-red-500 py-3"
          >
            Suspend Business
          </button>

        </div>

      </div>

      <div className="bg-white rounded-3xl border p-8">

        <h2 className="text-2xl font-bold">

        Business Performance

        </h2>

        <div className="grid md:grid-cols-4 gap-6 mt-8">

        <div>

        <p className="text-slate-500">
        Reviews
        </p>

        <h2 className="text-4xl font-bold">
        {analytics.total}
        </h2>

        </div>

        <div>

        <p className="text-slate-500">
        Average Rating
        </p>

        <h2 className="text-4xl font-bold">
        ⭐ {analytics.avgRating}
        </h2>

        </div>

        <div>

        <p className="text-slate-500">
        Positive
        </p>

        <h2 className="text-4xl font-bold">
        {analytics.positive}
        </h2>

        </div>

        <div>

        <p className="text-slate-500">
        Negative
        </p>

        <h2 className="text-4xl font-bold">
        {analytics.negative}
        </h2>

        </div>

        </div>

        </div>

        <div className="bg-white rounded-3xl border p-8">

          <h2 className="text-2xl font-bold">

          Recent Reviews

          </h2>

          <div className="space-y-5 mt-8">

          {feedback.length===0 && (

          <p>

          No feedback yet.

          </p>

          )}

          {feedback.slice(0,5).map((review)=>(

          <div
          key={review.id}
          className="border-b pb-5">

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

          <div className="bg-white rounded-3xl border p-8">

            <h2 className="text-2xl font-bold">
              Feedback Access
            </h2>

            <p className="text-slate-500 mt-2">
              Public feedback page for this business.
            </p>

            <input
              readOnly
              value={`${window.location.origin}/f/${business.slug}`}
              className="w-full mt-6 border rounded-xl p-3"
            />

          </div>

    </div>

  );
}