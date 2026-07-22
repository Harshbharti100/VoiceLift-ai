import { supabase } from "@/lib/supabase";

export async function getBusinesses(){

return await supabase

.from("businesses")

.select("*")

.order("created_at",{

ascending:false,

});

}