"use client";

import Card from "@/components/ui/Card";
import { useBusiness } from "@/hooks/useBusiness";
import { getDaysRemaining } from "@/utils/trial";

export default function SubscriptionCard() {
  const { business } = useBusiness();

  const days = business
    ? getDaysRemaining(
        business.subscription_end_date
      )
    : 0;

  return (
    <Card className="p-8">

      <h2 className="text-2xl font-bold">
        Subscription
      </h2>

      <div className="mt-8 space-y-3">

        <p>

          Plan

          <strong className="ml-2">
            Free Trial
          </strong>

        </p>

        <p>

          Days Remaining

          <strong className="ml-2">

            {days}

          </strong>

        </p>

        <button
          type="button"
          className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-white"
        >
          Upgrade to ₹1999/month
        </button>

      </div>

    </Card>
  );
}