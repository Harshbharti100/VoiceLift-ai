"use client";

import Header from "@/components/dashboard/Header";
import BusinessProfileCard from "@/components/settings/BusinessProfileCard";
import NotificationSettings from "@/components/settings/NotificationSettings";
import SubscriptionCard from "@/components/settings/SubscriptionCard";
import SecurityCard from "@/components/settings/SecurityCard";
import DangerZone from "@/components/settings/DangerZone";

export default function SettingsPage() {
  return (
    <>
      <Header title="Settings" />

      <div className="mx-auto max-w-6xl space-y-8 p-8">

        <BusinessProfileCard />

        <NotificationSettings />

        <SubscriptionCard />

        <SecurityCard />

        <DangerZone />

      </div>
    </>
  );
}