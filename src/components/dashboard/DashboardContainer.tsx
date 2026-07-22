import { ReactNode } from "react";

export default function DashboardContainer({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="bg-slate-50 min-h-screen">

      <div className="max-w-7xl mx-auto px-8 py-8">

        {children}

      </div>

    </div>
  );
}