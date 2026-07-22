"use client";

import Card from "@/components/ui/Card";
import { useBusiness } from "@/hooks/useBusiness";

export default function BusinessProfileCard() {
  const { business } = useBusiness();

  return (
    <Card className="p-8">

      <h2 className="text-2xl font-bold">
        Business Profile
      </h2>

      <p className="text-slate-500 mt-2">
        Update your business information.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mt-8">

        <div>
          <label className="text-sm font-medium">
            Business Name
          </label>

          <input
            value={business?.business_name || ""}
            readOnly
            className="mt-2 w-full rounded-xl border p-3"
          />
        </div>

        <div>
          <label className="text-sm font-medium">
            Owner Name
          </label>

          <input
            value={business?.owner_name || ""}
            readOnly
            className="mt-2 w-full rounded-xl border p-3"
          />
        </div>

        <div>
          <label className="text-sm font-medium">
            Email
          </label>

          <input
            value={business?.email || ""}
            readOnly
            className="mt-2 w-full rounded-xl border p-3"
          />
        </div>

        <div>
          <label className="text-sm font-medium">
            Phone
          </label>

          <input
            value={business?.phone || ""}
            readOnly
            className="mt-2 w-full rounded-xl border p-3"
          />
        </div>

      </div>

    </Card>
  );
}