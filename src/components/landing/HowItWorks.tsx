import {
  QrCode,
  Mic,
  BarChart3,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: <QrCode className="h-8 w-8" />,
    title: "Share Your QR Code",
    description:
      "Every business receives a unique QR code that customers can scan after their visit.",
  },
  {
    number: "02",
    icon: <Mic className="h-8 w-8" />,
    title: "Collect Voice & Text Feedback",
    description:
      "Customers instantly leave voice or text feedback without downloading an app or creating an account.",
  },
  {
    number: "03",
    icon: <BarChart3 className="h-8 w-8" />,
    title: "View AI Insights",
    description:
      "Analyze customer sentiment, ratings and recommendations from your private dashboard.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-white py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-3xl text-center">

          <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
            Simple Process
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900">
            Get Started in Just 3 Simple Steps
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            VoiceLift AI is designed to be simple for both businesses and customers.
            No complicated setup. No customer login required.
          </p>

        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
                {step.icon}
              </div>

              <span className="text-sm font-bold text-indigo-600">
                STEP {step.number}
              </span>

              <h3 className="mt-3 text-2xl font-bold text-slate-900">
                {step.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                {step.description}
              </p>

              {index !== steps.length - 1 && (
                <div className="absolute -right-5 top-1/2 hidden -translate-y-1/2 lg:block">
                  <ArrowRight className="h-8 w-8 text-slate-300" />
                </div>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}