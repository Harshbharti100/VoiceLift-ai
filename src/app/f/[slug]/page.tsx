"use client";

import VoiceRecorder from "@/components/feedback/VoiceRecorder";
import { uploadVoice } from "@/services/storage";
import { useEffect, useState } from "react";
import { getBusinessBySlug } from "@/services/business";
import { createFeedback } from "@/services/feedback";

interface Props {
  params: {
    slug: string;
  };
}

export default function FeedbackPage({
  params,
}: Props) {
  const [feedbackType, setFeedbackType] =
    useState("text");

  const [voiceFile, setVoiceFile] =
    useState<File | null>(
      null
    );

  const [business, setBusiness] =
    useState<any>(null);

  const [submitted, setSubmitted] =
    useState(false);

  const [form, setForm] =
    useState({
      customer_name: "",
      rating: 5,
      text_feedback: "",
    });

  useEffect(() => {
    loadBusiness();
  }, []);

  async function loadBusiness() {
    const result =
      await getBusinessBySlug(
        params.slug
      );

    setBusiness(result.data);
  }

  async function submitFeedback() {
    if (!business) return;

    let voiceUrl = "";

      if (
        feedbackType ===
          "voice" &&
        voiceFile
      ) {
        const uploaded =
          await uploadVoice(
            voiceFile
          );

        voiceUrl =
          uploaded || "";
      }

      let sentiment = "Neutral";

        if (
          feedbackType ===
            "text" &&
          form.text_feedback
        ) {
          const response =
            await fetch(
              "/api/analyze",
              {
                method: "POST",

                headers: {
                  "Content-Type":
                    "application/json",
                },

                body: JSON.stringify({
                  text:
                    form.text_feedback,
                }),
              }
            );

          const result =
            await response.json();

          sentiment =
            result.sentiment;
        }

    const error =
      await createFeedback({
        business_id: business.id,
        feedback_type: feedbackType,
        voice_url: voiceUrl,
        customer_name:
          form.customer_name,
        rating: form.rating,
        text_feedback:
          form.text_feedback,
          sentiment,
      });

    if (!error) {
      setSubmitted(true);
    }
  }

  if (!business)
    return (
      <div className="p-10">
        Loading...
      </div>
    );

  if (submitted)
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold">
            Thank You!
          </h1>

          <p className="mt-4">
            Your feedback has been submitted.
          </p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen flex justify-center items-center p-6">

      <div className="max-w-lg w-full bg-white border rounded-3xl p-8">

        <h1 className="text-3xl font-bold">
          {business.business_name}
        </h1>

        <p className="text-gray-500 mt-2">
          Share your experience
        </p>

        <div className="space-y-4 mt-8">

          <input
            placeholder="Your Name"
            className="w-full border p-3 rounded-xl"
            onChange={(e) =>
              setForm({
                ...form,
                customer_name:
                  e.target.value,
              })
            }
          />

          <label
            htmlFor="rating"
            className="block text-sm font-medium mb-2"
          >
            Rating
          </label>

          <select
            id="rating"
            className="w-full border p-3 rounded-xl"
            onChange={(e) =>
              setForm({
                ...form,
                rating:
                  Number(
                    e.target.value
                  ),
              })
            }
          >
            <option value="5">
              ⭐⭐⭐⭐⭐ Excellent
            </option>

            <option value="4">
              ⭐⭐⭐⭐ Good
            </option>

            <option value="3">
              ⭐⭐⭐ Average
            </option>

            <option value="2">
              ⭐⭐ Poor
            </option>

            <option value="1">
              ⭐ Very Poor
            </option>

          </select>

          <div className="flex gap-3 mt-6">

            <button
              onClick={() =>
                setFeedbackType(
                  "text"
                )
              }
              className="border px-4 py-2 rounded-xl"
            >
              Text
            </button>

            <button
              onClick={() =>
                setFeedbackType(
                  "voice"
                )
              }
              className="border px-4 py-2 rounded-xl"
            >
              Voice
            </button>

          </div>

          {feedbackType ===
            "text" ? (
              <textarea
                rows={5}
                placeholder="Tell us about your experience"
                className="w-full rounded-xl border border-slate-200 p-4 focus:border-indigo-500 focus:outline-none"
                onChange={(e) =>
                  setForm({
                    ...form,
                    text_feedback:
                      e.target.value,
                  })
                }
              />
            ) : (
              <VoiceRecorder
                onRecorded={
                  setVoiceFile
                }
              />
            )}

          <button
            onClick={submitFeedback}
            className="w-full rounded-xl bg-indigo-600 py-4 font-semibold text-white transition hover:bg-indigo-700"
          >
            Submit Feedback
          </button>

        </div>

      </div>

    </div>
  );
}