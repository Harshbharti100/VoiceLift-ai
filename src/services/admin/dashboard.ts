import { supabase } from "@/lib/supabase";

export async function getAdminStats() {

  const { count: businesses } =
    await supabase
      .from("businesses")
      .select("*", {
        count: "exact",
        head: true,
      });

  const { count: feedback } =
    await supabase
      .from("feedback")
      .select("*", {
        count: "exact",
        head: true,
      });

  const { count: trials } =
    await supabase
      .from("businesses")
      .select("*", {
        count: "exact",
        head: true,
      })
      .eq(
        "payment_status",
        "trial"
      );

  const { count: paid } =
    await supabase
      .from("businesses")
      .select("*", {
        count: "exact",
        head: true,
      })
      .eq(
        "payment_status",
        "paid"
      );

  return {
    businesses,
    feedback,
    trials,
    paid,
  };
}