"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How does VoiceLift AI work?",
    answer:
      "After signing up, your business receives a unique QR code. Customers scan the QR code and instantly leave voice or text feedback without creating an account.",
  },
  {
    question: "Do customers need to install an app?",
    answer:
      "No. Customers simply scan your QR code using their phone camera and submit feedback directly from their browser.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes. Every business receives a 30-day free trial with full access to all features.",
  },
  {
    question: "Who can view my customer feedback?",
    answer:
      "Only your business account and the VoiceLift AI administrator can access your dashboard, reviews, and analytics. Customer feedback is private and never publicly displayed.",
  },
  {
    question: "Can customers leave voice feedback?",
    answer:
      "Yes. VoiceLift AI supports both voice recordings and text feedback, making it easier for customers to share their experience.",
  },
  {
    question: "How much does VoiceLift AI cost?",
    answer:
      "After the 30-day free trial, the subscription is ₹1,999 per month with unlimited feedback collection and dashboard access.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-white py-24"
    >
      <div className="mx-auto max-w-4xl px-6">

        <div className="text-center">

          <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">

            Frequently Asked Questions

          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900">

            Everything You Need to Know

          </h2>

        </div>

        <div className="mt-16 space-y-5">

          {faqs.map((faq, index) => {

            const isOpen = openIndex === index;

            return (

              <div
                key={faq.question}
                className="rounded-2xl border border-slate-200 bg-white"
              >

                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between p-6 text-left"
                >

                  <h3 className="text-lg font-semibold text-slate-900">

                    {faq.question}

                  </h3>

                  <ChevronDown
                    className={`transition ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />

                </button>

                {isOpen && (

                  <div className="px-6 pb-6">

                    <p className="leading-7 text-slate-600">

                      {faq.answer}

                    </p>

                  </div>

                )}

              </div>

            );
          })}

        </div>

      </div>

    </section>
  );
}