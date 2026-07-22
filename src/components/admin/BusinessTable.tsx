"use client";

import { useState } from "react";
import Link from "next/link";

interface Business {
  id: string;
  business_name: string;
  owner_name: string;
  email: string;
  business_type: string;
  payment_status: string;
  created_at: string;
}

const [search, setSearch] =
  useState("");

interface Props {
  businesses: Business[];
}

export default function BusinessTable({
  businesses,
}: Props) {

    const filteredBusinesses =
        businesses.filter((business) =>

            business.business_name
            .toLowerCase()
            .includes(search.toLowerCase()) ||

            business.owner_name
            .toLowerCase()
            .includes(search.toLowerCase()) ||

            business.email
            .toLowerCase()
            .includes(search.toLowerCase())
        );
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

        <div className="mb-6">

            <input
                type="text"
                placeholder="Search business..."
                value={search}
                onChange={(e) =>
                setSearch(e.target.value)
                }
                className="w-full rounded-xl border border-slate-300 p-3 md:max-w-md"
            />

            </div>

      <table className="w-full">

        <thead className="bg-slate-100">

          <tr>

            <th className="p-4 text-left">
              Business
            </th>

            <th className="p-4 text-left">
              Owner
            </th>

            <th className="p-4 text-left">
              Type
            </th>

            <th className="p-4 text-left">
              Status
            </th>

            <th className="p-4 text-left">
              Joined
            </th>

          </tr>

        </thead>

        <tbody>

          {filteredBusinesses.map((business) => (

            <tr
              key={business.id}
              className="border-t hover:bg-slate-50 transition"
            >

              <td className="p-4">

                    <Link
                        href={`/admin/businesses/${business.id}`}
                        className="font-semibold text-indigo-600 hover:underline"
                    >
                        {business.business_name}
                    </Link>

                </td>

              <td className="p-4">
                {business.owner_name}
              </td>

              <td className="p-4">
                {business.business_type}
              </td>

              <td className="p-4">

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    business.payment_status === "paid"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {business.payment_status}
                </span>

              </td>

              <td className="p-4 text-slate-500">
                {new Date(
                  business.created_at
                ).toLocaleDateString()}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}