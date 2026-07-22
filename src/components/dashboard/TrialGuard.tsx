"use client";

import { useRouter }
from "next/navigation";

import { useEffect }
from "react";

import { getDaysRemaining }
from "@/utils/trial";

interface Props {
  business: any;
}

export default function TrialGuard({
  business,
}: Props) {
  const router =
    useRouter();

  useEffect(() => {
    if (!business) return;

    const days =
      getDaysRemaining(
        business.subscription_end_date
      );

    if (
      days <= 0 &&
      business.payment_status !==
        "active"
    ) {
      router.push(
        "/trial-expired"
      );
    }
  }, [business]);

  return null;
}