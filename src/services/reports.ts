import { supabase } from "@/lib/supabase";

export async function saveReport(
  businessId: string,
  reportText: string
) {
  const { error } =
    await supabase
      .from("reports")
      .insert([
        {
          business_id: businessId,
          report_text: reportText,
        },
      ]);

  return error;
}

export async function getReports(
  businessId: string
) {
  const { data } =
    await supabase
      .from("reports")
      .select("*")
      .eq("business_id", businessId)
      .order("created_at", {
        ascending: false,
      });

  return data || [];
}