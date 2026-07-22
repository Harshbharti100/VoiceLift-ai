import { supabase } from "@/lib/supabase";

export async function createFeedback(
  data: any
) {
  const { error } =
    await supabase
      .from("feedback")
      .insert([data]);

  return error;
}

export async function getFeedbackByBusiness(
  businessId: string
) {
  const { data, error } =
    await supabase
      .from("feedback")
      .select("*")
      .eq("business_id", businessId)
      .order("created_at", {
        ascending: false,
      });

  return { data, error };
}

export async function getBusinessAnalytics(
  businessId: string
) {
  const { data } =
    await supabase
      .from("feedback")
      .select("*")
      .eq(
        "business_id",
        businessId
      );

  return data || [];
}