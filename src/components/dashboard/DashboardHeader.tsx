"use client";

import { Bell, Search } from "lucide-react";

export default function DashboardHeader({
  businessName,
}: {
  businessName: string;
}) {
  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good morning"
      : hour < 18
      ? "Good afternoon"
      : "Good evening";

  return (
    <div className="flex justify-between items-center mb-8">

      <div>

        <p className="text-slate-500 text-sm">

          {greeting}

        </p>

        <h1 className="text-3xl font-bold mt-1">

          {businessName}

        </h1>

      </div>

      <div className="flex gap-3">

        <button
            type="button"
            title="Search"
            aria-label="Search"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white transition hover:bg-slate-50"
            >
            <Search className="h-5 w-5 text-slate-600" />
            </button>

            <button
            type="button"
            title="Notifications"
            aria-label="Notifications"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white transition hover:bg-slate-50"
            >
            <Bell className="h-5 w-5 text-slate-600" />
            </button>

      </div>

    </div>
  );
}