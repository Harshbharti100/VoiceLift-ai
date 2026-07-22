"use client";

import Header from "@/components/dashboard/Header";
import { useBusiness } from "@/hooks/useBusiness";
import { getFeedbackByBusiness } from "@/services/feedback";
import { saveReport } from "@/services/reports";
import { useState } from "react";

export default function ReportsPage() {
  const { business } =
    useBusiness();

  const [report, setReport] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function generate() {
    if (!business) return;

    setLoading(true);

    const feedbackResult =
      await getFeedbackByBusiness(
        business.id
      );

    const response =
      await fetch(
        "/api/report",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            feedback:
              feedbackResult.data,
          }),
        }
      );

    const result =
      await response.json();

    setReport(result.report);

    await saveReport(
      business.id,
      result.report
    );

    setLoading(false);
  }

  return (
    <>
      <Header title="AI Reports" />

      <div className="p-8">

        <button
          onClick={generate}
          className="bg-black text-white px-6 py-3 rounded-xl"
        >
          {loading
            ? "Generating..."
            : "Generate Report"}
        </button>

        {report && (
          <div className="bg-white rounded-2xl p-8 mt-8 whitespace-pre-wrap">
            {report}
          </div>
        )}

      </div>
    </>
  );
}