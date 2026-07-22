"use client";

import Card from "@/components/ui/Card";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

interface Props {
  url: string;
}

export default function FeedbackLinkCard({
  url,
}: Props) {
  const [copied, setCopied] =
    useState(false);

  async function copy() {
    await navigator.clipboard.writeText(url);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
    <Card className="p-6">

      <h2 className="text-xl font-bold">

        Feedback Link

      </h2>

      <p className="mt-2 text-sm text-slate-500">

        Share this link directly with your customers.

      </p>

      <div className="mt-5 flex gap-3">

        <input
          readOnly
          value={url}
          className="flex-1 rounded-xl border p-3"
        />

        <button
          type="button"
          onClick={copy}
          className="rounded-xl bg-indigo-600 px-5 text-white"
        >
          {copied ? (
            <Check size={18} />
          ) : (
            <Copy size={18} />
          )}
        </button>

      </div>

    </Card>
  );
}