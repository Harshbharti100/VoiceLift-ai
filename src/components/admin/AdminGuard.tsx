"use client";

import { useBusiness } from "@/hooks/useBusiness";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AdminGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { business } = useBusiness();

  const router = useRouter();

  useEffect(() => {
    if (
      business &&
      business.role !== "admin"
    ) {
      router.push("/dashboard");
    }
  }, [business]);

  if (!business)
    return (
      <div className="p-10">
        Loading...
      </div>
    );

  if (
    business.role !== "admin"
  )
    return null;

  return children;
}