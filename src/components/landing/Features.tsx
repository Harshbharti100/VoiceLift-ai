import {
  Mic,
  MessageSquare,
  QrCode,
  BrainCircuit,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: <Mic className="h-7 w-7" />,
    title: "Voice Feedback",
    description:
      "Customers can leave quick voice reviews in just a few seconds, increasing feedback collection.",
  },
  {
    icon: <MessageSquare className="h-7 w-7" />,
    title: "Text Reviews",
    description:
      "Collect written feedback alongside voice messages for complete customer insights.",
  },
  {
    icon: <QrCode className="h-7 w-7" />,
    title: "QR Code Collection",
    description:
      "Generate a unique QR code for your business so customers can instantly submit feedback.",
  },
  {
    icon: <BrainCircuit className="h-7 w-7" />,
    title: "AI Business Suggestions",
    description:
      "Receive weekly recommendations based on customer feedback to improve service quality.",
  },
  {
    icon: <BarChart3 className="h-7 w-7" />,
    title: "Analytics Dashboard",
    description:
      "Track ratings, customer sentiment, trends, and overall business performance from one dashboard.",
  },
  {
    icon: <ShieldCheck className="h-7 w-7" />,
    title: "Private & Secure",
    description:
      "Only business owners and administrators can access feedback, analytics, and reports.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-slate-50 py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-3xl text-center">

          <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
            Everything You Need
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900">
            Built for Modern Local Businesses
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            VoiceLift AI helps you collect more customer feedback,
            understand customer satisfaction, and make smarter business decisions.
          </p>

        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                {feature.icon}
              </div>

              <h3 className="text-xl font-semibold text-slate-900">
                {feature.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}