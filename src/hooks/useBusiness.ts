"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { getBusinessByUser } from "@/services/business";

export function useBusiness() {
  const [business, setBusiness] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadBusiness();
  }, []);

  async function loadBusiness() {
    const {
      data: { user },
    } =
      await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    const result =
      await getBusinessByUser(
        user.id
      );

    setBusiness(result.data);
    setLoading(false);
  }

  return {
    business,
    loading,
  };
}