import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-indigo-50 via-white to-white">

      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-32 text-center">

        <div className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-5 py-2 text-sm font-medium text-indigo-700">

          30-Day Free Trial • No Credit Card Required

        </div>

        <h1 className="mx-auto mt-8 max-w-5xl text-5xl font-bold leading-tight text-slate-900 md:text-7xl">

          Collect Customer Feedback

          <span className="block text-indigo-600">

            In Just 5 Seconds

          </span>

        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-xl leading-8 text-slate-600">

          VoiceLift AI helps restaurants, salons, gyms, clinics and local
          businesses collect voice and text feedback using QR codes, then
          transforms customer opinions into simple AI-powered business insights.

        </p>

        <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">

          <Link
            href="/signup"
            className="rounded-2xl bg-indigo-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-indigo-700"
          >
            Start Free Trial
          </Link>

          <Link
            href="#how-it-works"
            className="rounded-2xl border border-slate-300 bg-white px-8 py-4 text-lg font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            See How It Works
          </Link>

        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-slate-500">

          <span>✓ Voice Feedback</span>

          <span>✓ Text Reviews</span>

          <span>✓ QR Code Collection</span>

          <span>✓ AI Weekly Suggestions</span>

        </div>

      </div>

    </section>
  );
}