import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 py-24">

      <div className="mx-auto max-w-5xl px-6 text-center">

        <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white">

          Start Growing Today

        </span>

        <h2 className="mt-8 text-5xl font-bold leading-tight text-white">

          Turn Customer Feedback
          <br />
          Into Better Business Decisions

        </h2>

        <p className="mx-auto mt-8 max-w-3xl text-xl leading-8 text-indigo-100">

          Join VoiceLift AI and discover what your customers really think.
          Collect voice and text feedback, monitor customer satisfaction,
          and receive AI-powered recommendations every week.

        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">

          <Link
            href="/signup"
            className="inline-flex items-center gap-3 rounded-2xl bg-white px-8 py-4 text-lg font-semibold text-indigo-700 transition hover:scale-105"
          >
            Start Free Trial

            <ArrowRight className="h-5 w-5" />

          </Link>

          <Link
            href="/login"
            className="rounded-2xl border border-white/30 px-8 py-4 text-lg font-semibold text-white transition hover:bg-white/10"
          >
            Login
          </Link>

        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-indigo-100">

          <span>✓ 30-Day Free Trial</span>

          <span>✓ No Credit Card Required</span>

          <span>✓ Setup in Under 5 Minutes</span>

        </div>

      </div>

    </section>
  );
}