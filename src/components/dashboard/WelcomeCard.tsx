"use client";

import { useBusiness } from "@/hooks/useBusiness";
import { getDaysRemaining } from "@/utils/trial";

export default function WelcomeCard() {
  const { business } = useBusiness();

  if (!business) return null;

  const days = getDaysRemaining(
    business.subscription_end_date
  );

  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 18
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white p-8 shadow-lg">

      <p className="text-lg opacity-90">

        {greeting},

      </p>

      <h1 className="text-4xl font-bold mt-2">

        {business.owner_name}

      </h1>

      <p className="mt-2 text-indigo-100">

        {business.business_name}

      </p>

      <div className="flex gap-4 mt-8">

        <div className="bg-white/15 rounded-xl px-5 py-3">

          Trial

          <div className="font-bold">

            {days} Days Left

          </div>

        </div>

        <div className="bg-white/15 rounded-xl px-5 py-3">

          Plan

          <div className="font-bold">

            ₹1999/month

          </div>

        </div>

      </div>

    </div>
  );
}