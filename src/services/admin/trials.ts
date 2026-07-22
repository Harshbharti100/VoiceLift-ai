import { supabase } from "@/lib/supabase";

export async function getExpiringTrials(){

return await supabase

.from("businesses")

.select("*")

.eq("payment_status","trial")

.order(
"subscription_end_date",
{
ascending:true,
}
)

.limit(5);

}