import Card from "@/components/ui/Card";

export default function NotificationSettings() {
  return (
    <Card className="p-8">

      <h2 className="text-2xl font-bold">
        Email Notifications
      </h2>

      <p className="text-slate-500 mt-2">
        Control which emails you receive.
      </p>

      <div className="space-y-5 mt-8">

        <label className="flex items-center justify-between">

          Weekly AI Report

          <input
            type="checkbox"
            checked
            readOnly
          />

        </label>

        <label className="flex items-center justify-between">

          Negative Review Alerts

          <input
            type="checkbox"
            checked
            readOnly
          />

        </label>

        <label className="flex items-center justify-between">

          Trial & Billing Reminders

          <input
            type="checkbox"
            checked
            readOnly
          />

        </label>

      </div>

    </Card>
  );
}