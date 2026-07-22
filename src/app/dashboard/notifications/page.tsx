"use client";

import { useEffect, useState } from "react";
import Header from "@/components/dashboard/Header";
import { useBusiness } from "@/hooks/useBusiness";
import {
  getNotifications,
  markNotificationRead,
} from "@/services/notifications";

export default function NotificationsPage() {

  const { business } =
    useBusiness();

  const [notifications, setNotifications] =
    useState<any[]>([]);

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

    setNotifications(
      result.data || []
    );

  }

  async function read(id: string) {

    await markNotificationRead(id);

    load();

  }

  return (
    <>
      <Header title="Notifications" />

      <div className="p-8 space-y-4">

        {notifications.length === 0 && (
          <div className="bg-white rounded-2xl p-8">
            No notifications.
          </div>
        )}

        {notifications.map((notification) => (

          <div
            key={notification.id}
            onClick={() =>
              read(notification.id)
            }
            className={`bg-white rounded-2xl border p-6 cursor-pointer transition ${
              notification.is_read
                ? ""
                : "border-indigo-500"
            }`}
          >

            <h2 className="font-bold">

              {notification.title}

            </h2>

            <p className="text-slate-500 mt-2">

              {notification.description}

            </p>

          </div>

        ))}

      </div>
    </>
  );
}