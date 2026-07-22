"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-xl">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}

        <Link href="/" className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-lg font-bold text-white shadow-sm">

            V

          </div>

          <div>

            <h1 className="text-lg font-bold text-slate-900">

              VoiceLift AI

            </h1>

            <p className="text-xs text-slate-500">

              Customer Feedback Platform

            </p>

          </div>

        </Link>

        {/* Desktop Navigation */}

        <nav className="hidden items-center gap-10 lg:flex">

          <a
            href="#features"
            className="text-slate-600 transition hover:text-indigo-600"
          >
            Features
          </a>

          <a
            href="#how-it-works"
            className="text-slate-600 transition hover:text-indigo-600"
          >
            How It Works
          </a>

          <a
            href="#pricing"
            className="text-slate-600 transition hover:text-indigo-600"
          >
            Pricing
          </a>

          <a
            href="#faq"
            className="text-slate-600 transition hover:text-indigo-600"
          >
            FAQ
          </a>

        </nav>

        {/* Desktop Buttons */}

        <div className="hidden items-center gap-3 lg:flex">

          <Link
            href="/login"
            className="rounded-xl border border-slate-300 px-5 py-2.5 font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="rounded-xl bg-indigo-600 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-indigo-700"
          >
            Start Free Trial
          </Link>

        </div>

        {/* Mobile Button */}

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-xl border border-slate-200 p-2 lg:hidden"
          aria-label="Toggle Menu"
        >
          {open ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>

      </div>

      {/* Mobile Menu */}

      {open && (

        <div className="border-t border-slate-200 bg-white lg:hidden">

          <div className="space-y-4 p-6">

            <a
              href="#features"
              className="block text-slate-700"
            >
              Features
            </a>

            <a
              href="#how-it-works"
              className="block text-slate-700"
            >
              How It Works
            </a>

            <a
              href="#pricing"
              className="block text-slate-700"
            >
              Pricing
            </a>

            <a
              href="#faq"
              className="block text-slate-700"
            >
              FAQ
            </a>

            <hr />

            <Link
              href="/login"
              className="block rounded-xl border border-slate-300 px-5 py-3 text-center"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="block rounded-xl bg-indigo-600 px-5 py-3 text-center font-medium text-white"
            >
              Start Free Trial
            </Link>

          </div>

        </div>

      )}

    </header>
  );
}