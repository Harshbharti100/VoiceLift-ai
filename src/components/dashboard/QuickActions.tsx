"use client";

import Link from "next/link";
import { useBusiness } from "@/hooks/useBusiness";

export default function QuickActions() {
  const { business } = useBusiness();

  if (!business) return null;

  const feedbackLink =
    `${window.location.origin}/f/${business.slug}`;

  async function copy() {
    await navigator.clipboard.writeText(
      feedbackLink
    );

    alert("Feedback link copied.");
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6">

      <h2 className="text-xl font-bold">

        Quick Actions

      </h2>

      <div className="grid md:grid-cols-2 gap-4 mt-6">

        <Link
          href="/dashboard/tools"
          className="rounded-xl bg-indigo-600 text-white text-center py-3 font-semibold"
        >
          QR & Feedback
        </Link>

        <button
          type="button"
          onClick={copy}
          className="rounded-xl border py-3 font-semibold"
        >
          Copy Feedback Link
        </button>

        <Link
          href="/dashboard/analytics"
          className="rounded-xl border py-3 text-center font-semibold"
        >
          Analytics
        </Link>

        <Link
          href="/dashboard/reviews"
          className="rounded-xl border py-3 text-center font-semibold"
        >
          Reviews
        </Link>

      </div>

    </div>
  );
}