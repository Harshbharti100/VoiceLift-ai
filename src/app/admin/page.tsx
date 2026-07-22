"use client";

import { useEffect,useState } from "react";
import KPI from "@/components/admin/KPI";
import { getAdminStats } from "@/services/admin/dashboard";
import PlatformCard from "@/components/admin/PlatformCard";
import { getPlatformOverview } from "@/services/admin/platform";

export default function AdminDashboard(){

const [stats,setStats]=useState<any>();
const [overview,setOverview]= useState<any>();

useEffect(()=>{

load();

},[]);

async function load(){

const data=await getAdminStats();

setStats(data);

const platform=await getPlatformOverview();

setOverview(platform);

}

if(!stats)

return <div className="p-10">

Loading...

</div>

return(

<div className="p-10">

<h1 className="text-4xl font-bold">

VoiceLift AI Admin

</h1>

<div className="grid md:grid-cols-2 gap-6 mt-8">

    <PlatformCard

    title="Today's Signups"

    value={
    overview?.todayBusinesses||0
    }

    />

    <PlatformCard

    title="Today's Feedback"

    value={
    overview?.todayFeedback||0
    }

    />

    </div>

<div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">

<KPI

title="Businesses"

value={stats.businesses||0}

/>

<KPI

title="Trials"

value={stats.trials||0}

/>

<KPI

title="Paid"

value={stats.paid||0}

/>

<KPI

title="Feedback"

value={stats.feedback||0}

/>

</div>

</div>

);

}