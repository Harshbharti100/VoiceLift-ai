import { supabase } from "@/lib/supabase";

export async function getPlatformOverview() {

  const today =
    new Date().toISOString().split("T")[0];

  const { count: todayBusinesses } =
    await supabase
      .from("businesses")
      .select("*", {
        head: true,
        count: "exact",
      })
      .gte("created_at", today);

  const { count: todayFeedback } =
    await supabase
      .from("feedback")
      .select("*", {
        head: true,
        count: "exact",
      })
      .gte("created_at", today);

  return {
    todayBusinesses,
    todayFeedback,
  };
}