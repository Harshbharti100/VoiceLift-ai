import { supabase } from "@/lib/supabase";

export async function getBusinessFeedback(
  businessId: string
) {
  return await supabase
    .from("feedback")
    .select("*")
    .eq("business_id", businessId)
    .order("created_at", {
      ascending: false,
    });
}