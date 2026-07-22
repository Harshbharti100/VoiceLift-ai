"use client";

import { useEffect, useState } from "react";
import {
  Copy,
  Download,
  QrCode,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";

import Header from "@/components/dashboard/Header";
import { supabase } from "@/lib/supabase";
import { getBusinessByUser } from "@/services/business";
import { generateQRCode } from "@/utils/generateQRCode";

export default function ToolsPage() {
  const [business, setBusiness] = useState<any>(null);
  const [qrCode, setQrCode] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadBusiness();
  }, []);

  async function loadBusiness() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const result = await getBusinessByUser(user.id);

    setBusiness(result.data);

    if (result.data) {
      const feedbackUrl =
        `${window.location.origin}/f/${result.data.slug}`;

      const qr = await generateQRCode(
        feedbackUrl,
        result.data.business_name
      );

      setQrCode(qr);
    }
  }

  if (!business) return <div className="p-10">Loading...</div>;

  const feedbackUrl =
    `${window.location.origin}/f/${business.slug}`;

  async function copyLink() {
    await navigator.clipboard.writeText(feedbackUrl);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
    <>
      <Header title="QR & Feedback Tools" />

      <div className="mx-auto max-w-7xl space-y-8 p-8">

        <div>

          <h2 className="text-3xl font-bold">
            Share Your Feedback Page
          </h2>

          <p className="mt-2 text-slate-500">
            Let customers scan the QR code or open your feedback link.
          </p>

        </div>

        <div className="grid gap-8 lg:grid-cols-2">

          {/* QR Card */}

          <div className="rounded-3xl border bg-white p-8 shadow-sm">

            <div className="flex items-center gap-3">

              <QrCode className="text-indigo-600" />

              <h3 className="text-xl font-semibold">
                QR Code
              </h3>

            </div>

            <div className="mt-8 flex justify-center">

              {qrCode && (
                <img
                  src={qrCode}
                  alt="QR Code"
                  className="w-72 rounded-2xl border"
                />
              )}

            </div>

            <button
              type="button"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border py-3 hover:bg-slate-50"
            >
              <Download size={18} />
              Download QR
            </button>

          </div>

          {/* Link Card */}

          <div className="rounded-3xl border bg-white p-8 shadow-sm">

            <h3 className="text-xl font-semibold">
              Feedback Link
            </h3>

            <p className="mt-2 text-slate-500">
              Share this link through WhatsApp, SMS or Email.
            </p>

            <input
              value={feedbackUrl}
              readOnly
              className="mt-6 w-full rounded-xl border bg-slate-50 p-4"
            />

            <div className="mt-6 grid gap-4">

              <button
                type="button"
                onClick={copyLink}
                className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-white hover:bg-indigo-700"
              >
                {copied ? (
                  <>
                    <CheckCircle2 size={18} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={18} />
                    Copy Link
                  </>
                )}
              </button>

              <a
                href={feedbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border py-3 hover:bg-slate-50"
              >
                <ExternalLink size={18} />
                Open Feedback Page
              </a>

            </div>

          </div>

        </div>

        {/* Tips */}

        <div className="rounded-3xl bg-indigo-600 p-8 text-white">

          <h3 className="text-2xl font-bold">
            Best Practice
          </h3>

          <p className="mt-4 leading-8 text-indigo-100">
            Place your QR code near the billing counter or reception desk and
            ask satisfied customers to scan it immediately after their visit.
            This usually results in much higher feedback rates.
          </p>

        </div>

      </div>
    </>
  );
}