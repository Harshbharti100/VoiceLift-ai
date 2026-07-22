"use client";

import { useBusiness } from "@/hooks/useBusiness";

export default function WelcomeBanner() {
  const { business } = useBusiness();

  return (
    <div className="mb-8 rounded-3xl bg-gradient-to-r from-indigo-600 to-indigo-500 p-8 text-white shadow-lg">

      <p className="text-sm opacity-90">
        Welcome back
      </p>

      <h2 className="mt-2 text-3xl font-bold">
        {business?.business_name}
      </h2>

      <p className="mt-4 max-w-2xl text-indigo-100">
        Monitor customer satisfaction, track reviews,
        and receive AI-powered recommendations to grow
        your business.
      </p>

    </div>
  );
}