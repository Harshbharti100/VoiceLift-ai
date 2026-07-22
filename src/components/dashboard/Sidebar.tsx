"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  MessageSquare,
  BarChart3,
  QrCode,
  FileText,
  Settings,
  LogOut,
  Sparkles,
  Building2,
} from "lucide-react";

import { supabase } from "@/lib/supabase";
import { useBusiness } from "@/hooks/useBusiness";
import { getDaysRemaining } from "@/utils/trial";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const { business } = useBusiness();

  const daysRemaining = business
    ? getDaysRemaining(business.subscription_end_date)
    : 0;

  async function logout() {
    await supabase.auth.signOut();
    router.push("/");
  }

  const menus = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Reviews",
      href: "/dashboard/reviews",
      icon: MessageSquare,
    },
    {
      title: "Analytics",
      href: "/dashboard/analytics",
      icon: BarChart3,
    },
    {
      title: "QR & Links",
      href: "/dashboard/tools",
      icon: QrCode,
    },
    {
      title: "Reports",
      href: "/dashboard/reports",
      icon: FileText,
    },
    {
      title: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="flex w-72 flex-col border-r border-slate-200 bg-white">

      {/* Logo */}

      <div className="border-b border-slate-200 p-7">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white">

            <Building2 size={24} />

          </div>

          <div>

            <h2 className="text-xl font-bold text-slate-900">
              VoiceLift AI
            </h2>

            <p className="text-sm text-slate-500">
              Business Dashboard
            </p>

          </div>

        </div>

      </div>

      {/* Business Card */}

      {business && (
        <div className="m-5 rounded-3xl bg-gradient-to-br from-indigo-600 to-indigo-700 p-5 text-white shadow-lg">

          <p className="text-sm text-indigo-100">
            Active Business
          </p>

          <h3 className="mt-2 text-lg font-bold">
            {business.business_name}
          </h3>

          <p className="mt-1 text-sm text-indigo-100">
            {business.business_type}
          </p>

          <div className="mt-5 rounded-2xl bg-white/10 p-4">

            <p className="text-xs uppercase tracking-wide text-indigo-100">
              Trial Remaining
            </p>

            <h4 className="mt-2 text-3xl font-bold">
              {daysRemaining}
            </h4>

            <p className="text-sm text-indigo-100">
              Days Left
            </p>

          </div>

        </div>
      )}

      {/* Navigation */}

      <nav className="flex-1 px-4">

        <div className="space-y-2">

          {menus.map((menu) => {
            const Icon = menu.icon;

            const active =
              pathname === menu.href;

            return (
              <Link
                key={menu.title}
                href={menu.href}
                className={`flex items-center gap-4 rounded-2xl px-4 py-3 font-medium transition-all ${
                  active
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon size={20} />

                {menu.title}
              </Link>
            );
          })}

        </div>

      </nav>

      {/* Upgrade Card */}

      <div className="mx-5 mb-4 rounded-3xl border border-indigo-100 bg-indigo-50 p-5">

        <div className="flex items-center gap-2">

          <Sparkles
            size={18}
            className="text-indigo-600"
          />

          <h4 className="font-semibold text-slate-900">
            VoiceLift AI Pro
          </h4>

        </div>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          You're currently using the free trial.
          Billing will become available after the MVP launch.
        </p>

        <button
          type="button"
          disabled
          className="mt-5 w-full cursor-not-allowed rounded-xl bg-indigo-600 py-3 font-medium text-white opacity-60"
        >
          Upgrade Soon
        </button>

      </div>

      {/* Logout */}

      <div className="border-t border-slate-200 p-5">

        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 py-3 font-medium text-slate-700 transition hover:bg-slate-100"
        >
          <LogOut size={18} />

          Logout
        </button>

      </div>

    </aside>
  );
}