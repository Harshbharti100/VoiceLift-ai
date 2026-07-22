import {
  BarChart3,
  Mic,
 QrCode,
  BrainCircuit,
} from "lucide-react";

export default function DashboardPreview() {
  return (
    <section className="bg-slate-50 py-24">

      <div className="mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left Side */}

          <div>

            <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
              Powerful Dashboard
            </span>

            <h2 className="mt-6 text-4xl font-bold text-slate-900 leading-tight">

              Everything You Need To Understand Your Customers

            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">

              Monitor customer satisfaction, listen to voice reviews,
              analyze ratings, discover trends, and receive AI-powered
              business recommendations—all from one secure dashboard.

            </p>

            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4">

                <div className="rounded-xl bg-indigo-100 p-3">
                  <Mic className="h-6 w-6 text-indigo-600" />
                </div>

                <div>

                  <h3 className="font-semibold text-slate-900">
                    Voice & Text Reviews
                  </h3>

                  <p className="text-slate-600">
                    Listen and read every customer response.
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <div className="rounded-xl bg-indigo-100 p-3">
                  <BarChart3 className="h-6 w-6 text-indigo-600" />
                </div>

                <div>

                  <h3 className="font-semibold text-slate-900">
                    Real-Time Analytics
                  </h3>

                  <p className="text-slate-600">
                    Understand customer satisfaction instantly.
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <div className="rounded-xl bg-indigo-100 p-3">
                  <BrainCircuit className="h-6 w-6 text-indigo-600" />
                </div>

                <div>

                  <h3 className="font-semibold text-slate-900">
                    Weekly AI Suggestions
                  </h3>

                  <p className="text-slate-600">
                    Receive practical recommendations every week.
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <div className="rounded-xl bg-indigo-100 p-3">
                  <QrCode className="h-6 w-6 text-indigo-600" />
                </div>

                <div>

                  <h3 className="font-semibold text-slate-900">
                    QR Feedback Collection
                  </h3>

                  <p className="text-slate-600">
                    Collect more reviews with a simple QR scan.
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Right Side */}

          <div className="relative">

            <div className="rounded-[32px] border border-slate-200 bg-white p-4 shadow-2xl">

              <div className="rounded-2xl border bg-slate-100 overflow-hidden">

                {/* Replace this image later with your actual dashboard screenshot */}

                <img
                  src="/dashboard-preview.png"
                  alt="VoiceLift AI Dashboard"
                  className="w-full"
                />

              </div>

            </div>

            {/* Floating Card */}

            <div className="absolute -left-6 top-8 hidden rounded-2xl border bg-white p-5 shadow-xl lg:block">

              <p className="text-sm text-slate-500">
                Customer Satisfaction
              </p>

              <h3 className="mt-1 text-3xl font-bold text-green-600">
                92%
              </h3>

            </div>

            <div className="absolute -right-6 bottom-10 hidden rounded-2xl border bg-white p-5 shadow-xl lg:block">

              <p className="text-sm text-slate-500">
                New Reviews
              </p>

              <h3 className="mt-1 text-3xl font-bold text-indigo-600">
                +154
              </h3>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}