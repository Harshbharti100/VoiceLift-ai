import { supabase } from "@/lib/supabase";

export async function getWeeklyReports(
  businessId: string
) {
  return await supabase
    .from("weekly_reports")
    .select("*")
    .eq("business_id", businessId)
    .order("created_at", {
      ascending: false,
    });
}

export async function saveWeeklyReport(
  businessId: string,
  report: any
) {
  return await supabase
    .from("weekly_reports")
    .insert([
      {
        business_id: businessId,
        report,
      },
    ]);
}