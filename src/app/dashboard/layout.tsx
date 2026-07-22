import Sidebar from "@/components/dashboard/Sidebar";
import MobileSidebar from "@/components/dashboard/MobileSidebar";
import AuthGuard from "@/components/auth/AuthGuard";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>

      <div className="min-h-screen bg-slate-50">

        <MobileSidebar />

        <div className="flex">

          <div className="hidden lg:block">
            <Sidebar />
          </div>

          <main className="flex-1">
            {children}
          </main>

        </div>

      </div>

    </AuthGuard>
  );
}