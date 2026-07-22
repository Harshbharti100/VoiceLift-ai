import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-10 md:grid-cols-4">

          <div>

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-lg font-bold text-white">

                V

              </div>

              <div>

                <h3 className="text-xl font-bold text-slate-900">
                  VoiceLift AI
                </h3>

                <p className="text-sm text-slate-500">
                  Customer Feedback Platform
                </p>

              </div>

            </div>

            <p className="mt-6 leading-7 text-slate-600">
              Helping local businesses collect customer feedback,
              understand customer satisfaction, and improve through AI-powered insights.
            </p>

          </div>

          <div>

            <h4 className="font-semibold text-slate-900">
              Product
            </h4>

            <div className="mt-5 space-y-3">

              <a href="#features" className="block text-slate-600 hover:text-indigo-600">
                Features
              </a>

              <a href="#pricing" className="block text-slate-600 hover:text-indigo-600">
                Pricing
              </a>

              <a href="#faq" className="block text-slate-600 hover:text-indigo-600">
                FAQ
              </a>

            </div>

          </div>

          <div>

            <h4 className="font-semibold text-slate-900">
              Account
            </h4>

            <div className="mt-5 space-y-3">

              <Link
                href="/signup"
                className="block text-slate-600 hover:text-indigo-600"
              >
                Start Free Trial
              </Link>

              <Link
                href="/login"
                className="block text-slate-600 hover:text-indigo-600"
              >
                Login
              </Link>

            </div>

          </div>

          <div>

            <h4 className="font-semibold text-slate-900">
              Contact
            </h4>

            <div className="mt-5 space-y-3 text-slate-600">

              <p>support@voicelift.ai</p>

              <p>India</p>

            </div>

          </div>

        </div>

        <div className="mt-16 border-t border-slate-200 pt-8 text-center text-sm text-slate-500">

          © {year} VoiceLift AI. All rights reserved.

        </div>

      </div>

    </footer>
  );
}