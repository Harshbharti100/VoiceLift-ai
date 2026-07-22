import Link from "next/link";
import { Check } from "lucide-react";

const features = [
  "30-Day Free Trial",
  "Unlimited Voice Feedback",
  "Unlimited Text Feedback",
  "Unlimited QR Scans",
  "Private Business Dashboard",
  "Analytics & Insights",
  "Weekly AI Suggestions",
  "Weekly Email Reports",
  "Business Support",
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="bg-white py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-3xl text-center">

          <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
            Simple Pricing
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            One Plan.
            Everything Included.
          </h2>

          <p className="mt-5 text-lg text-slate-600">
            No hidden fees. No complicated plans.
            Just everything your business needs.
          </p>

        </div>

        <div className="mx-auto mt-16 max-w-xl">

          <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-xl">

            <div className="text-center">

              <h3 className="text-3xl font-bold">
                VoiceLift AI
              </h3>

              <p className="mt-4 text-slate-600">
                Start free today.
              </p>

              <div className="mt-10">

                <span className="text-6xl font-bold">
                  ₹1,999
                </span>

                <span className="text-xl text-slate-500">
                  /month
                </span>

              </div>

              <p className="mt-3 text-green-600 font-semibold">
                30-Day Free Trial Included
              </p>

            </div>

            <div className="mt-10 space-y-5">

              {features.map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-3"
                >

                  <Check className="h-5 w-5 text-green-600" />

                  <span className="text-slate-700">
                    {item}
                  </span>

                </div>

              ))}

            </div>

            <Link
              href="/signup"
              className="mt-10 block rounded-2xl bg-indigo-600 py-4 text-center text-lg font-semibold text-white transition hover:bg-indigo-700"
            >
              Start Free Trial
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}