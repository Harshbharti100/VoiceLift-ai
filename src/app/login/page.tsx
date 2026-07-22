"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Building2, ShieldCheck, Sparkles } from "lucide-react";
import { signIn } from "@/services/auth";

export default function LoginPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);

    const result = await signIn(email, password);

    if (result.error) {
      alert(result.error.message);
      setLoading(false);
      return;
    }

    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-slate-50">

      {/* Left Panel */}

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

            Welcome Back.

          </h2>

          <p className="mt-8 text-lg leading-8 text-indigo-100">

            Access your dashboard, customer reviews,
            analytics and AI-powered business insights.

          </p>

          <div className="mt-14 space-y-6">

            <div className="flex items-center gap-4">
              <ShieldCheck />
              <span>Private & Secure Dashboard</span>
            </div>

            <div className="flex items-center gap-4">
              <Sparkles />
              <span>Weekly AI Recommendations</span>
            </div>

            <div className="flex items-center gap-4">
              <Building2 />
              <span>Designed for Local Businesses</span>
            </div>

          </div>

        </div>

      </div>

      {/* Right Panel */}

      <div className="flex items-center justify-center p-8">

        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-10 shadow-xl">

          <div className="text-center">

            <h1 className="text-3xl font-bold">
              Login
            </h1>

            <p className="mt-3 text-slate-500">
              Access your VoiceLift AI dashboard
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-6"
          >

            <div>

              <label className="mb-2 block text-sm font-medium">
                Email Address
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-indigo-500 focus:outline-none"
              />

            </div>

            <div>

              <label className="mb-2 block text-sm font-medium">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? "text":"password"}
                  required
                  value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 pr-12 focus:border-indigo-500 focus:outline-none"
                />

                <button
                  type="button"
                  onClick={()=>setShowPassword(!showPassword)}
                  className="absolute right-4 top-4 text-slate-500"
                >
                  {showPassword ? <EyeOff size={20}/> : <Eye size={20}/>}
                </button>

              </div>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-indigo-600 py-4 font-semibold text-white transition hover:bg-indigo-700"
            >
              {loading ? "Signing In..." : "Login"}
            </button>

          </form>

          <p className="mt-8 text-center text-slate-500">

            Don't have an account?{" "}

            <Link
              href="/signup"
              className="font-semibold text-indigo-600"
            >
              Start Free Trial
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}