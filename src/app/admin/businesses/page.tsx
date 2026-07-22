"use client";

import { useEffect, useState } from "react";

import BusinessTable from "@/components/admin/BusinessTable";

import { getBusinesses } from "@/services/admin/businesses";

export default function BusinessesPage() {

  const [businesses, setBusinesses] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadBusinesses();
  }, []);

  async function loadBusinesses() {

    const result =
      await getBusinesses();

    setBusinesses(result.data || []);

    setLoading(false);
  }

  if (loading) {
    return (
      <div className="p-10">

        Loading businesses...

      </div>
    );
  }

  return (

    <div className="p-10 space-y-8">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">

            Businesses

          </h1>

          <p className="text-slate-500 mt-2">

            Manage all registered businesses.

          </p>

        </div>

      </div>

      <div className="rounded-2xl bg-white border border-slate-200 p-6">

        <h2 className="text-xl font-semibold">

            Total Businesses

        </h2>

        <p className="text-5xl font-bold mt-3">

            {businesses.length}

        </p>

        </div>

      <BusinessTable
        businesses={businesses}
      />

    </div>

  );
}