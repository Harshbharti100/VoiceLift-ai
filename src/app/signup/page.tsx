"use client";
import Link from "next/link";
import {  Eye,  EyeOff, Building2,Sparkles,ShieldCheck,} from "lucide-react";
import React, { useState } from "react";
import { signUp } from "@/services/auth";
import { createBusiness } from "@/services/business";
import { generateSlug } from "@/utils/generateSlug";
import { BUSINESS_TYPES } from "@/types/business";
import { useRouter } from "next/navigation";
import { createNotification } from "@/services/notifications";
import toast from "react-hot-toast";

export default function SignupPage() {
  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  const [showPassword, setShowPassword] = useState(false);  

  const [form, setForm] = useState({
    owner_name: "",
    business_name: "",
    email: "",
    password: "",
    phone: "",
    business_type: "",
  });

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    try {
      setLoading(true);

      const slug = generateSlug(form.business_name);

      const trialEndDate = new Date();
      trialEndDate.setDate(trialEndDate.getDate() + 30);

      console.log("STEP 1 - Signing up...");

      const authResponse = await signUp(
        form.email,
        form.password
      );

      console.log("STEP 2 - Auth Response:", authResponse);

      if (authResponse.error) {
        toast.error(authResponse.error.message);
        setLoading(false);
        return;
      }

      console.log("STEP 3 - User ID:", authResponse.data.user?.id);

      const businessError = await createBusiness({
        user_id: authResponse.data.user?.id,
        owner_name: form.owner_name,
        business_name: form.business_name,
        email: form.email,
        phone: form.phone,
        business_type: form.business_type,
        slug,
        payment_status: "trial",
        trial_end_date: trialEndDate.toISOString(),
        subscription_end_date: trialEndDate.toISOString(),
      });

      console.log(businessError);

      if (businessError.error) {
        toast.error(businessError.error.message);
        console.log(businessError.error);
        setLoading(false);
        return;
      }

      console.log("STEP 4 - Business Error:", businessError);

      if (businessError) {
        toast.error("Unable to create business.");
        setLoading(false);
        return;
      }

      console.log("STEP 5 - Success");

      await createNotification(
      authResponse.data.user!.id,
      "Welcome to VoiceLift AI",
      "Your free 30-day trial has started. Start collecting customer voice and text feedback today."
    );

    toast.success(
      "Account created successfully!"
    );

      router.push("/login");
    } catch (err) {
      console.error("SIGNUP ERROR:", err);
      toast.error("Something went wrong.");
      setLoading(false);
    }
  }

  return (
  <div className="min-h-screen grid lg:grid-cols-2 bg-slate-50">

    {/* Left Side */}

    <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-indigo-700 via-indigo-600 to-slate-900 text-white px-20">

      <div className="max-w-md">

        <div className="flex items-center gap-3 mb-10">

          <div className="h-14 w-14 rounded-2xl bg-white text-indigo-700 flex items-center justify-center">

            <Building2 size={28} />

          </div>

          <div>

            <h1 className="text-3xl font-bold">
              VoiceLift AI
            </h1>

            <p className="text-indigo-100">
              Customer Feedback Platform
            </p>

          </div>

        </div>

        <h2 className="text-5xl font-bold leading-tight">
          Start Your Free Trial
        </h2>

        <p className="mt-8 text-lg leading-8 text-indigo-100">
          Create your business account and start collecting
          voice & text feedback in just a few minutes.
        </p>

        <div className="mt-14 space-y-6">

          <div className="flex items-center gap-4">
            <ShieldCheck />
            <span>30-Day Free Trial</span>
          </div>

          <div className="flex items-center gap-4">
            <Sparkles />
            <span>Weekly AI Business Insights</span>
          </div>

          <div className="flex items-center gap-4">
            <Building2 />
            <span>No Credit Card Required</span>
          </div>

        </div>

      </div>

    </div>

    {/* Right Side */}

    <div className="flex items-center justify-center p-8">

      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-10 shadow-xl">

        <div className="text-center">

          <h1 className="text-3xl font-bold">
            Create Account
          </h1>

          <p className="mt-3 text-slate-500">
            Start your 30-day free trial today
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          <input
            placeholder="Owner Name"
            className="w-full rounded-xl border border-slate-300 p-3 focus:border-indigo-500 focus:outline-none"
            onChange={(e)=>
              setForm({
                ...form,
                owner_name:e.target.value
              })
            }
          />

          <input
            placeholder="Business Name"
            className="w-full rounded-xl border border-slate-300 p-3 focus:border-indigo-500 focus:outline-none"
            onChange={(e)=>
              setForm({
                ...form,
                business_name:e.target.value
              })
            }
          />

          <select
            value={form.business_type}
            className="w-full rounded-xl border border-slate-300 p-3 focus:border-indigo-500 focus:outline-none"
            onChange={(e)=>
              setForm({
                ...form,
                business_type:e.target.value
              })
            }
          >

            <option value="">
              Select Business Type
            </option>

            {BUSINESS_TYPES.map(type=>(
              <option
                key={type}
                value={type}
              >
                {type}
              </option>
            ))}

          </select>

          <input
            placeholder="Phone Number"
            className="w-full rounded-xl border border-slate-300 p-3 focus:border-indigo-500 focus:outline-none"
            onChange={(e)=>
              setForm({
                ...form,
                phone:e.target.value
              })
            }
          />

          <input
            type="email"
            placeholder="Business Email"
            className="w-full rounded-xl border border-slate-300 p-3 focus:border-indigo-500 focus:outline-none"
            onChange={(e)=>
              setForm({
                ...form,
                email:e.target.value
              })
            }
          />

          <div className="relative">

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Password"
              className="w-full rounded-xl border border-slate-300 p-3 pr-12 focus:border-indigo-500 focus:outline-none"
              onChange={(e)=>
                setForm({
                  ...form,
                  password:e.target.value
                })
              }
            />

            <button
              type="button"
              onClick={()=>
                setShowPassword(
                  !showPassword
                )
              }
              className="absolute right-4 top-4 text-slate-500"
            >

              {showPassword
                ? <EyeOff size={20}/>
                : <Eye size={20}/>
              }

            </button>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-indigo-600 py-4 font-semibold text-white transition hover:bg-indigo-700"
          >

            {loading
              ? "Creating Account..."
              : "Start Free Trial"}

          </button>

        </form>

        <p className="mt-8 text-center text-slate-500">

          Already have an account?{" "}

          <Link
            href="/login"
            className="font-semibold text-indigo-600"
          >
            Login
          </Link>

        </p>

      </div>

    </div>

  </div>
);}