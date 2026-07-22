import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="bg-slate-50 py-24">

      <div className="mx-auto max-w-5xl px-6">

        <div className="rounded-[32px] border border-slate-200 bg-white p-12 text-center shadow-sm">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100">

            <Sparkles className="h-10 w-10 text-indigo-600" />

          </div>

          <span className="mt-8 inline-flex rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">

            Early Access Program

          </span>

          <h2 className="mt-8 text-4xl font-bold text-slate-900">

            Become One of Our First Success Stories

          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">

            VoiceLift AI is now welcoming early businesses to try the platform.
            Join today with a 30-day free trial and help shape the future of
            AI-powered customer feedback.

          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl bg-slate-50 p-6">

              <h3 className="text-3xl font-bold text-indigo-600">

                30 Days

              </h3>

              <p className="mt-2 text-slate-600">

                Free Trial

              </p>

            </div>

            <div className="rounded-2xl bg-slate-50 p-6">

              <h3 className="text-3xl font-bold text-indigo-600">

                ₹1,999

              </h3>

              <p className="mt-2 text-slate-600">

                Monthly After Trial

              </p>

            </div>

            <div className="rounded-2xl bg-slate-50 p-6">

              <h3 className="text-3xl font-bold text-indigo-600">

                Unlimited

              </h3>

              <p className="mt-2 text-slate-600">

                Customer Feedback

              </p>

            </div>

          </div>

          <Link
            href="/signup"
            className="mt-12 inline-flex items-center gap-3 rounded-2xl bg-indigo-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-indigo-700"
          >

            Start Your Free Trial

            <ArrowRight className="h-5 w-5" />

          </Link>

        </div>

      </div>

    </section>
  );
}