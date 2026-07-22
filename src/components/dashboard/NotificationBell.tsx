"use client";

import { Bell } from "lucide-react";
import { useBusiness } from "@/hooks/useBusiness";
import { getNotifications } from "@/services/notifications";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function NotificationBell() {
  const { business } = useBusiness();

  const [count, setCount] =
    useState(0);

  useEffect(() => {
    if (business) {
      load();
    }
  }, [business]);

  async function load() {
    const result =
      await getNotifications(
        business.id
      );

    const unread =
      result.data?.filter(
        (n: any) => !n.is_read
      ).length || 0;

    setCount(unread);
  }

  return (
    <Link
      href="/dashboard/notifications"
      className="relative"
    >
      <Bell size={22} />

      {count > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
          {count}
        </span>
      )}

    </Link>
  );
}