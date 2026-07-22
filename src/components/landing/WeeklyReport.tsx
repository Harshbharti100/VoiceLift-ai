import {
  Mail,
  BrainCircuit,
  TrendingUp,
  CheckCircle,
} from "lucide-react";

export default function WeeklyReport() {
  return (
    <section className="bg-white py-24">

      <div className="mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left */}

          <div>

            <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
              Weekly AI Report
            </span>

            <h2 className="mt-6 text-4xl font-bold text-slate-900 leading-tight">
              Every Sunday, Your Business Gets Smarter
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              VoiceLift AI analyzes customer feedback collected during the week
              and prepares easy-to-understand recommendations that help improve
              customer satisfaction and grow your business.
            </p>

            <div className="mt-10 space-y-5">

              <div className="flex gap-4">

                <BrainCircuit className="mt-1 h-6 w-6 text-indigo-600" />

                <div>

                  <h3 className="font-semibold text-slate-900">
                    AI Suggestions
                  </h3>

                  <p className="text-slate-600">
                    Personalized recommendations based on customer feedback.
                  </p>

                </div>

              </div>

              <div className="flex gap-4">

                <TrendingUp className="mt-1 h-6 w-6 text-indigo-600" />

                <div>

                  <h3 className="font-semibold text-slate-900">
                    Business Trends
                  </h3>

                  <p className="text-slate-600">
                    Discover patterns before they become problems.
                  </p>

                </div>

              </div>

              <div className="flex gap-4">

                <CheckCircle className="mt-1 h-6 w-6 text-indigo-600" />

                <div>

                  <h3 className="font-semibold text-slate-900">
                    Actionable Insights
                  </h3>

                  <p className="text-slate-600">
                    Practical improvements instead of complicated reports.
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Right */}

          <div>

            <div className="rounded-3xl border border-slate-200 bg-white shadow-xl">

              <div className="rounded-t-3xl bg-indigo-600 px-6 py-5 text-white">

                <div className="flex items-center gap-3">

                  <Mail className="h-6 w-6" />

                  <div>

                    <h3 className="font-semibold">
                      Weekly AI Business Report
                    </h3>

                    <p className="text-sm text-indigo-100">
                      Sunday • 9:00 AM
                    </p>

                  </div>

                </div>

              </div>

              <div className="space-y-6 p-8">

                <div className="rounded-2xl bg-slate-50 p-5">

                  <h4 className="font-semibold text-slate-900">
                    Customer Satisfaction
                  </h4>

                  <p className="mt-2 text-3xl font-bold text-green-600">
                    91%
                  </p>

                </div>

                <div>

                  <h4 className="font-semibold text-slate-900">
                    AI Recommendation
                  </h4>

                  <p className="mt-2 leading-7 text-slate-600">
                    Customers appreciate your service quality, but several
                    reviews mention waiting time. Reducing average waiting time
                    by 5–10 minutes may improve satisfaction.
                  </p>

                </div>

                <div>

                  <h4 className="font-semibold text-slate-900">
                    Top Positive Topic
                  </h4>

                  <p className="mt-2 text-slate-600">
                    Friendly Staff ⭐
                  </p>

                </div>

                <div>

                  <h4 className="font-semibold text-slate-900">
                    Improvement Opportunity
                  </h4>

                  <p className="mt-2 text-slate-600">
                    Faster Service
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}