"use client";

import { Bell, Search } from "lucide-react";
import { useBusiness } from "@/hooks/useBusiness";
import NotificationBell from "./NotificationBell";

interface Props {
  title: string;
}

export default function Header({
  title,
}: Props) {
  const { business } = useBusiness();

  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 18
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <header className="border-b border-slate-200 bg-white">

      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-8 py-6">

        <div>

          <p className="text-sm font-medium text-indigo-600">
            {greeting}
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            {business?.business_name || title}
          </h1>

          <p className="mt-2 text-slate-500">
            Monitor customer feedback and business performance.
          </p>

        </div>

        <div className="flex items-center gap-4">

          <button
            type="button"
            title="Search"
            aria-label="Search"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 hover:bg-slate-100"
          >
            <Search className="h-5 w-5" />
          </button>

          <NotificationBell />

          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600 text-lg font-semibold text-white">

            {business?.business_name?.charAt(0).toUpperCase() || "V"}

          </div>

        </div>

      </div>

    </header>
  );
}